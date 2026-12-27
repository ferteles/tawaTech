/**
 * Microsoft Clarity (mapas de calor e gravação de visitas), no mesmo projeto do app Tauá, para seguir a
 * pessoa do site até o app. Carrega para todos, sem pedir aceite, por decisão de 26/12/2026.
 * Só roda em tauatech.com: fica fora de localhost e das prévias da Vercel.
 */
const PROJETO = 'zyabmzmgx2';

export const clarity = `if(/^(www\\.)?tauatech\\.com$/.test(location.hostname)){(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${PROJETO}");}`;
