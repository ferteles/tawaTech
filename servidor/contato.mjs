/**
 * Recebe o formulário de contato (POST /api/contato) e manda por e-mail para a TauáTech, com "responder para"
 * quem escreveu. Roda no container do site, atrás do Caddy, e não guarda nada em disco.
 *
 * Precisa de SMTP_USER e SMTP_PASS no .env do painel (docs/deploy-vps.md). Sem eles responde 503, e o formulário
 * oferece o WhatsApp e o aplicativo de e-mail.
 */
import { createServer } from 'node:http';
import nodemailer from 'nodemailer';

const { SMTP_HOST = 'mail.tauatech.com', SMTP_USER, SMTP_PASS, SMTP_FROM, CONTATO_PARA = 'falecom@tauatech.com' } = process.env;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const PORTA = 3001;

const MAX_CORPO = 20_000;
/** Preenchimento mais rápido que isto é de robô. */
const MIN_MS = 1500;
const JANELA = 10 * 60_000;
const POR_IP = 5;
/** Limite geral por dia: protege a caixa de entrada mesmo de quem troca de IP. */
const POR_DIA = 200;

const EMAIL = /^[^\s@<>",;:()[\]\\]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/i;

const correio = SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({
    host: SMTP_HOST, port: SMTP_PORT, secure: SMTP_PORT === 465, requireTLS: SMTP_PORT !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
  })
  : null;

/** Horários dos envios recentes, por IP; 'todos' é o limite geral. */
const envios = new Map();
function passou(chave, limite, janela) {
  const agora = Date.now();
  const recentes = (envios.get(chave) ?? []).filter((t) => agora - t < janela);
  if (recentes.length >= limite) return true;
  envios.set(chave, [...recentes, agora]);
  return false;
}
setInterval(() => {
  for (const [chave, tempos] of envios) if (chave !== 'todos' && Date.now() - tempos.at(-1) > JANELA) envios.delete(chave);
}, JANELA).unref();

class Recusa extends Error {
  constructor(status) { super(String(status)); this.status = status; }
}

async function lerCorpo(req) {
  const partes = [];
  let tamanho = 0;
  for await (const parte of req) {
    tamanho += parte.length;
    if (tamanho > MAX_CORPO) throw new Recusa(413);
    partes.push(parte);
  }
  try {
    const dados = JSON.parse(Buffer.concat(partes).toString('utf8'));
    if (dados && typeof dados === 'object') return dados;
  } catch { /* cai na recusa abaixo */ }
  throw new Recusa(400);
}

const linha = (v, max) => (typeof v === 'string' ? v.replace(/\p{Cc}+/gu, ' ').trim().slice(0, max) : '');
const texto = (v, max) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n\t]/gu, '').trim().slice(0, max) : '');

/** Outro site não pode usar o visitante para enviar: a origem tem que ser a do próprio endereço. */
function mesmaOrigem(req) {
  try { return new URL(req.headers.origin).host === req.headers.host; } catch { return false; }
}

async function receber(req) {
  if (req.method !== 'POST') throw new Recusa(405);
  if (!mesmaOrigem(req) || !req.headers['content-type']?.startsWith('application/json')) throw new Recusa(403);
  const d = await lerCorpo(req);

  const email = linha(d.email, 254);
  const mensagem = texto(d.mensagem, 5000);
  if (!EMAIL.test(email) || !mensagem) throw new Recusa(400);
  // robô: responde como se tivesse enviado, para não ensinar o que foi barrado
  if (d.site || !(Number(d.ms) >= MIN_MS)) return;
  if (!correio) throw new Recusa(503);

  const ip = String(req.headers['cf-connecting-ip'] ?? req.headers['x-forwarded-for'] ?? '').slice(0, 64);
  if (passou(`ip:${ip}`, POR_IP, JANELA) || passou('todos', POR_DIA, 24 * 60 * 60_000)) throw new Recusa(429);

  const nome = linha(d.nome, 120);
  const assunto = linha(d.assunto, 120);
  const pagina = linha(d.pagina, 200);
  await correio.sendMail({
    from: SMTP_FROM || { name: 'Site TauáTech', address: SMTP_USER },
    to: CONTATO_PARA,
    replyTo: { name: nome, address: email },
    subject: `Contato pelo site: ${assunto || nome || email}`,
    text: [
      `Nome: ${nome || 'não informado'}`,
      `E-mail: ${email}`,
      `Assunto: ${assunto || 'não informado'}`,
      `Página: ${pagina || 'não informada'}`,
      '',
      mensagem,
      '',
      '-- ',
      'Responda este e-mail para falar direto com quem escreveu.',
    ].join('\n'),
  });
}

createServer(async (req, res) => {
  let status = 204;
  try {
    await receber(req);
  } catch (e) {
    status = e instanceof Recusa ? e.status : 502;
    if (status === 502) console.error(`[contato] falha ao enviar: ${e.message}`);
  }
  // sobrou corpo por ler (recusa antes do fim): fecha a conexão em vez de esperar o resto
  res.writeHead(status, { 'Cache-Control': 'no-store', ...(req.complete ? {} : { Connection: 'close' }) }).end();
}).listen(PORTA, '127.0.0.1', () => {
  console.log(`[contato] ${correio ? `envio por ${SMTP_HOST}:${SMTP_PORT}` : 'sem SMTP_USER e SMTP_PASS: envio desligado'}`);
});
