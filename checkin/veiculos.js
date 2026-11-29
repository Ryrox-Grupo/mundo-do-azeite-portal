/* Desenhos das categorias de equipamento (vista de lado, virados para a direita).
   Cores do Grupo: azul-escuro #0F1E36, azul #008BD2, vidro #cfe8f7. Minuta. */
(function(){
const N='var(--vN,#0F1E36)',B='var(--vB,#008BD2)',L='var(--vL,#cfe8f7)',W='#fff';
const roda=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="${W}"/><circle cx="${x}" cy="${y}" r="${r*.18}" fill="${B}"/>`;
const carro=(cor)=>`<path d="M4 36v-9q0-4 4-5l12-2 10-9q2-2 5-2h16q3 0 5 2l9 9 7 1q4 1 4 5v10z" fill="${cor}"/>
 <path d="M24 20l8-7h9v7z" fill="${L}"/><path d="M44 13h7l7 7H44z" fill="${L}"/>
 <rect x="4" y="32" width="72" height="4" fill="${N}"/><rect x="71" y="24" width="4" height="3" rx="1" fill="${W}"/>
 ${roda(20,37,7)}${roda(60,37,7)}`;
const D={
 trator:`<path d="M34 22h30q4 0 4 4v8H34z" fill="${B}"/><rect x="66" y="24" width="2.5" height="9" fill="${N}"/>
  <rect x="50" y="10" width="2.6" height="12" rx="1" fill="${N}"/>
  <path d="M14 7h22l2 24H12z" fill="${N}"/><path d="M17 10h16l1.5 18H15.5z" fill="${L}"/>
  <rect x="11" y="4" width="28" height="4" rx="2" fill="${B}"/>
  <rect x="30" y="33" width="36" height="5" fill="${N}"/>
  <circle cx="22" cy="36" r="13" fill="${N}"/><circle cx="22" cy="36" r="11" fill="none" stroke="#2c4366" stroke-width="2" stroke-dasharray="3 2.2"/>
  <circle cx="22" cy="36" r="5.5" fill="${W}"/><circle cx="22" cy="36" r="2.2" fill="${B}"/>
  <path d="M6 36a16 16 0 0 1 32 0" fill="none" stroke="${B}" stroke-width="3"/>
  ${roda(60,40,8)}`,
 carrinha:`<path d="M4 38V12q0-4 4-4h40q3 0 5 2l12 10 9 3q3 1 3 4v11z" fill="${B}"/>
  <path d="M50 12l11 9H50z" fill="${L}"/><path d="M47 10v26" stroke="${N}" stroke-opacity=".35" stroke-width="1.5"/>
  <rect x="42" y="23" width="3" height="1.6" rx=".8" fill="${N}"/>
  <rect x="4" y="34" width="74" height="4" fill="${N}"/><rect x="72" y="25" width="4" height="3" rx="1" fill="${W}"/>
  ${roda(20,38,7)}${roda(62,38,7)}`,
 camiao:`<rect x="3" y="6" width="48" height="28" rx="2" fill="${L}" stroke="${N}" stroke-width="2"/>
  <path d="M19 8v24M35 8v24" stroke="${N}" stroke-opacity=".25" stroke-width="1.5"/>
  <path d="M53 12h14l9 11v13H53z" fill="${B}"/><path d="M57 15h9l6 8H57z" fill="${L}"/>
  <rect x="72" y="29" width="3.5" height="3" rx="1" fill="${W}"/>
  <rect x="3" y="34" width="73" height="4" fill="${N}"/>
  ${roda(14,40,7)}${roda(29,40,7)}${roda(65,40,7)}`,
 ligeiro:carro(B),
 atrelado:`<rect x="4" y="14" width="48" height="18" rx="2" fill="${B}"/><rect x="4" y="14" width="48" height="3" fill="${N}"/>
  <path d="M20 18v13M36 18v13" stroke="${L}" stroke-opacity=".7" stroke-width="1.5"/>
  <path d="M52 28l20 4" stroke="${N}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="74" cy="32.5" r="2.8" fill="none" stroke="${N}" stroke-width="2"/>
  <path d="M66 31v8" stroke="${N}" stroke-width="2"/><circle cx="66" cy="41" r="2.2" fill="${N}"/>
  ${roda(22,36,7)}${roda(37,36,7)}`,
 alfaia:`<rect x="14" y="12" width="44" height="5" rx="1.5" fill="${B}"/>
  <path d="M58 14L70 5V21z" fill="none" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="70" cy="5" r="2.2" fill="${N}"/><circle cx="70" cy="21" r="2.2" fill="${N}"/>
  ${[22,33,44,55].map(x=>`<path d="M${x} 17c0 7-5 11 0 19" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/><path d="M${x-1} 35l5 2-4 1z" fill="${B}"/>`).join('')}
  <path d="M16 15L9 31" stroke="${N}" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="9" cy="33" r="6.5" fill="${L}" stroke="${N}" stroke-width="2"/><circle cx="9" cy="33" r="1.8" fill="${N}"/>`,
 cliente:carro('#5aa9d6')+`<circle cx="70" cy="10" r="9" fill="${N}"/>
  <path d="M65.5 14.5l6-6" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M71 5.6a3.2 3.2 0 1 0 3.4 3.4l-2.2.4-1.6-1.6z" fill="${W}"/>`
};
D.maquina=D.alfaia;
window.veic=(k,w=84)=>`<svg class="veic" viewBox="0 0 80 50" width="${w}" height="${Math.round(w*50/80)}" aria-hidden="true">${D[k]||D.ligeiro}</svg>`;
})();
