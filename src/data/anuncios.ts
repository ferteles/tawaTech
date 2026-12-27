import { ADSENSE } from './empresa';

/**
 * Google AdSense com anúncios automáticos: onde e quantos aparecem se decide na conta do Google, que também
 * serve para desligar tudo. Carrega para todos, sem aviso de cookies, como o Clarity (data/clarity.ts).
 * Só roda em tauatech.com: visitas e cliques de teste contam contra a conta. Fora da página de erro e da
 * política, onde o Google não quer anúncio ou não faz sentido ter.
 */
export const anuncios = `if(/^(www\\.)?tauatech\\.com$/.test(location.hostname)){(function(d){
var s=d.createElement("script");s.async=true;s.crossOrigin="anonymous";
s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${ADSENSE}";d.head.appendChild(s);
})(document);}`;
