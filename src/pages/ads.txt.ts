import { ADSENSE } from '../data/empresa';

/** Quem pode vender anúncios em tauatech.com. O último código é o do Google, igual para todos. */
export const GET = () => new Response(`google.com, ${ADSENSE}, DIRECT, f08c47fec0942fa0\n`);
