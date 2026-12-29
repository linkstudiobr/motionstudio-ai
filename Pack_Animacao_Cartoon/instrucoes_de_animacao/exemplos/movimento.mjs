// Auxiliares analíticos; não são um motor de animação.
export const clamp01=x=>Math.max(0,Math.min(1,x));
export const lerp=(a,b,u)=>a+(b-a)*u;
export function progress(t,start,end){if(!(end>start))throw Error('Intervalo precisa ter duração positiva');return clamp01((t-start)/(end-start));}
export function smooth(u){u=clamp01(u);return u*u*(3-2*u);}
export function minimumJerk(u){u=clamp01(u);return u*u*u*(10+u*(-15+6*u));}
export function vector(a,b,u){if(a.length!==b.length)throw Error('Dimensões diferentes');return a.map((x,i)=>lerp(x,b[i],u));}
export function criticalSpring(t,frequency=10){if(!(frequency>0))throw Error('Frequência inválida');const x=Math.max(0,t)*frequency;return 1-(1+x)*Math.exp(-x);}
export function track(t,keys,frequency=10){if(!keys.length)throw Error('Faltam alvos');let value=keys[0][1];for(let i=1;i<keys.length;i++){if(!(keys[i][0]>keys[i-1][0]))throw Error('Alvos fora de ordem');value+=(keys[i][1]-keys[i-1][1])*criticalSpring(t-keys[i][0],frequency);}return value;}
// Cada amostra depende apenas do índice/seed, e não da ordem das chamadas.
export function hash(index,seed=1){let n=Math.imul(index|0,0x45d9f3b)^(seed|0);n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
export function eventActive(t,start,end){return t>=start&&t<end;}
