/* Verificação do equipamento (níveis, inspeção, lubrificação, segurança) — o mesmo ecrã no telemóvel e no back-office.
   Regras em regras-ponto.js (= Registo de Ponto). Usa os globais da página: S, esc, ic, reV, comprimir, temMotor. Minuta. */
const LUBD={'1|base':{horas:3095,em:'27-11',por:'David'},'2|base':{horas:2150,em:'21-11',por:'oficina'},'3|base':{horas:5400,em:'26-11',por:'oficina'},'9|atom':{desde:12,em:'26-11',por:'Manuel Silva'}};
function estadoLub(x,p){const r=LUBD[x.id+'|'+p.id];if(!r)return{vencida:true,desde:null,r:null};const desde=r.desde!=null?r.desde:Math.round(((x.horas||0)-r.horas)*10)/10;return{vencida:desde>=p.horas,desde,falta:Math.round((p.horas-desde)*10)/10,r}}
const lubAtiva=(p)=>S.tipo==='checkout'||estadoLub(S.eq,p).vencida||!!(S.lub[p.id]||{}).fazer;
function faltasVerif(){const f=[],x=S.eq;if(temMotor(x.cat)&&!String(S.r.cont||'').trim())f.push(x.cat==='trator'?'horas de motor':'quilómetros');
 REGRAS.lista(x.cat).forEach(s=>{if(s.lub){REGRAS.planosLub(x).forEach(p=>{if(!lubAtiva(p))return;const L=S.lub[p.id]||{},pts=L.pts||{};if(!p.pontos.every((_,i)=>pts[i])&&!(L.motivo||'').trim())f.push('lubrificação: pontos ou motivo')});return}
  s.itens.forEach(it=>{const v=S.r[it.k];if(v==null)f.push(it.n.toLowerCase());else if(it.mau&&it.mau.includes(v)&&!S.fv[it.k])f.push('fotografia: '+it.n.toLowerCase())})});return f}
function itemHtml(it){const r=S.r[it.k];let h=`<div class="ck"><div class="ck-n">${it.n}</div>`;
 if(it.pct)h+=`<div class="gauge ${r==null?'vazio':''}"><input type="range" min="0" max="100" step="5" value="${r??50}" oninput="this.parentNode.classList.remove('vazio');this.parentNode.querySelector('.val').textContent=REGRAS.txtPct(+this.value)" onchange="S.r['${it.k}']=+this.value;reV()">
  <div class="marcas"><span>Vazio</span><span>¼</span><span>½</span><span>¾</span><span>Cheio</span></div><div class="val">${r==null?'Arraste até onde o ponteiro do painel está':REGRAS.txtPct(r)}</div></div>`;
 else if(it.vareta){const v=S.r[it.k+'_v'];h+=`<div class="gauge oleo ${r==null?'vazio':''}"><input type="range" min="0" max="99" step="3" value="${v??50}" oninput="this.parentNode.classList.remove('vazio');this.parentNode.querySelector('.val').textContent=REGRAS.txtNiv(+this.value)" onchange="S.r['${it.k}']=REGRAS.catNiv(+this.value);S.r['${it.k}_v']=+this.value;reV()">
  <div class="marcas"><span>Abaixo</span><span>Mínimo</span><span>Meio</span><span>Máximo</span></div><div class="val">${r==null?'Arraste até onde o óleo está':REGRAS.txtNiv(v)}</div></div>`}
 else h+='<div class="seg">'+it.op.map(([v,n])=>`<button class="${r===v?(it.mau.includes(v)?'on mau':'on'):''}" onclick="S.r['${it.k}']='${v}';reV()">${n}</button>`).join('')+'</div>';
 if(it.mau&&it.mau.includes(r))h+=(S.fv[it.k]?`<div class="ck-foto"><img src="${S.fv[it.k]}"><label class="mini">Trocar fotografia<input type="file" accept="image/*" capture="environment" hidden onchange="fotoV(this,'${it.k}')"></label></div>`
  :`<label class="foto-obr">${ic('camara',16)} Tirar fotografia (obrigatória)<input type="file" accept="image/*" capture="environment" hidden onchange="fotoV(this,'${it.k}')"></label>`)+`<input class="campo" style="margin-top:8px" placeholder="O que viu? (opcional)" value="${esc(S.r['obs_'+it.k]||'')}" onchange="S.r['obs_${it.k}']=this.value">`;
 return h+'</div>'}
function lubHtml(){return REGRAS.planosLub(S.eq).map(p=>{const e=estadoLub(S.eq,p),L=S.lub[p.id]||{},ativo=lubAtiva(p),quem=e.r?(e.r.por==='oficina'?'na oficina':'por '+esc(e.r.por)):'';
 let h=`<div class="ck"><div class="ck-n">${p.nome}</div><div class="mudo" style="margin-bottom:8px">${!e.r?'<b style="color:var(--perigo)">Sem registo</b>: fazer agora.':e.vencida?`<b style="color:var(--perigo)">Vencida:</b> ${e.desde} h desde a última (${e.r.em}, ${quem}).`:`<b style="color:var(--ok)">Em dia:</b> ${e.desde} h desde a última (${e.r.em}, ${quem}). Faltam ${e.falta} h.`}${S.tipo==='checkout'?'<br><b>Na entrega faz-se toda a lubrificação.</b>':''}</div>`;
 if(!ativo)return h+`<button class="mini" onclick="S.lub['${p.id}']={fazer:true};reV()">Fiz a lubrificação agora</button></div>`;
 const pts=L.pts||{};h+=p.pontos.map((n,i)=>`<label class="pt ${pts[i]?'on':''}"><input type="checkbox" ${pts[i]?'checked':''} onchange="lubPt('${p.id}',${i})"> ${n}</label>`).join('');
 if(!p.pontos.every((_,i)=>pts[i]))h+=`<input class="campo" style="margin-top:8px" placeholder="Porque não lubrificou os pontos que faltam?" value="${esc(L.motivo||'')}" onchange="(S.lub['${p.id}']=S.lub['${p.id}']||{}).motivo=this.value;reV()">`;
 return h+'</div>'}).join('')}
function lubPt(id,i){const L=S.lub[id]=S.lub[id]||{};L.pts=L.pts||{};L.pts[i]=!L.pts[i];reV()}
function fotoV(inp,k){if(!inp.files[0])return;comprimir(inp.files[0],u=>{S.fv[k]=u;reV()})}
