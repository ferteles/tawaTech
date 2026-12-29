/**
 * Microsoft Clarity (mapas de calor e gravação de visitas), no mesmo projeto do app Tauá, para seguir a
 * pessoa do site até o app. Só roda em tauatech.com: fica fora de localhost e das prévias da Vercel.
 *
 * Fora da Europa carrega para todos, sem pedir aceite, por decisão de 26/12/2026. No Espaço Econômico Europeu,
 * no Reino Unido e na Suíça só carrega depois do aceite na mensagem do AdSense (Privacidade e mensagens). O aceite
 * chega pelo modo de consentimento do Google, que precisa estar ligado lá para análise: desligado, a resposta é
 * "não configurado" e o Clarity não carrega na Europa.
 *
 * O país vem da Cloudflare (/cdn-cgi/trace). Sem resposta ou com país desconhecido, vale a regra da Europa.
 */
const PROJETO = 'zyabmzmgx2';

/** Os 30 países do Espaço Econômico Europeu, os territórios da UE com código próprio, Reino Unido e Suíça. */
const EUROPA = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO AX GF GP MQ MF RE YT GB CH';

/** Em googlefc.ConsentModePurposeStatusEnum, 1 é "aceito". */
const ACEITO = 1;

export const clarity = `if(/^(www\\.)?tauatech\\.com$/.test(location.hostname)){(function(w,d){
var ligado=false;
function ligar(){
if(ligado)return;ligado=true;
w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};
var s=d.createElement("script");s.async=true;s.src="https://www.clarity.ms/tag/${PROJETO}";d.head.appendChild(s);
}
function conferir(){
var g=w.googlefc,v=g.getGoogleConsentModeValues&&g.getGoogleConsentModeValues();
if(v&&v.analyticsStoragePurposeConsentStatus===${ACEITO}){
ligar();w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});
}else if(ligado){
w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});w.clarity("stop");ligado=false;
}
}
function esperar(){
var g=w.googlefc=w.googlefc||{};g.callbackQueue=g.callbackQueue||[];
g.callbackQueue.push({CONSENT_MODE_DATA_READY:conferir});
g.callbackQueue.push({CONSENT_DATA_READY:conferir});
}
fetch("/cdn-cgi/trace").then(function(r){return r.ok?r.text():""}).catch(function(){return""}).then(function(t){
var p=(/^loc=([A-Z]{2})$/m.exec(t)||[])[1];
if(p&&p!=="XX"&&"${EUROPA}".split(" ").indexOf(p)<0)ligar();else esperar();
});
})(window,document);}`;
