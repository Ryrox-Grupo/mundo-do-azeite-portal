/* Regras do check-in / check-out e da verificação — as MESMAS do Registo de Ponto
   (copiadas de codigo/rh/registo-de-ponto/fonte.html, v0.18, 29-11-2026).
   Na versão final esta peça vive em _alicerce e o Ponto e o Check-in leem os dois daqui:
   o que se muda num, muda no outro. Minuta. */
window.REGRAS=(function(){
// --- Fotografias (Ponto: ANG + INT; máquina acoplada nos 4 ângulos; danos com fotografia) ---
const ANG=[['frente','Frente','canto da frente, a 45°'],['traseira','Traseira','canto de trás, a 45°'],['latEsq','Lateral esquerda','de lado, a 45°'],['latDir','Lateral direita','de lado, a 45°']];
const INT={trator:[['painel','Interior: painel e comandos','horas de motor e combustível à vista'],['cabine','Interior: banco e cabine','banco, comandos e vidros']],
  veiculo:[['painel','Interior: painel','quilómetros e combustível à vista'],['cabine','Interior: bancos','bancos e tablier']]};
const semMotor=c=>c==='atrelado'||c==='maquina';
const fotosBase=c=>c==='trator'?[...ANG,...INT.trator]:semMotor(c)?[...ANG]:[...ANG,...INT.veiculo];
const temAcoplada=c=>c==='trator';            // no Ponto: "Tem alguma máquina ou alfaia acoplada?"
const fotosAcoplada=()=>ANG.map(([k,n,d])=>['alf_'+k,'Máquina: '+n.toLowerCase(),d]);

// --- Verificação (Ponto: CK) ---
const NIV=[['max','Máximo'],['meio','Meio'],['min','Mínimo'],['abaixo','Abaixo do mínimo']];
const FUGA=[['nao','Não há fugas'],['sim','Há fugas']];
const I={
 oleoMotor:{k:'oleoMotor',n:'Óleo do motor (vareta)',op:NIV,mau:['min','abaixo'],vareta:true},
 oleoHidr:{k:'oleoHidr',n:'Óleo hidráulico (visor ou vareta)',op:NIV,mau:['min','abaixo'],vareta:true},
 refrig:{k:'refrig',n:'Líquido de refrigeração',op:[['ok','No nível'],['baixo','Baixo']],mau:['baixo']},
 comb:{k:'comb',n:'Combustível',pct:true},
 adblue:{k:'adblue',n:'AdBlue',pct:true},
 pneus:{k:'pneus',n:'Estado dos pneus',op:[['bom','Bons'],['gasto','Gastos'],['danificado','Furado / danificado']],mau:['gasto','danificado']},
 fugasTravao:{k:'fugasTravao',n:'Fugas de óleo nos engates do travão',op:FUGA,mau:['sim']},
 fugasCubos:{k:'fugasCubos',n:'Fugas de óleo nos cubos das rodas',op:FUGA,mau:['sim']},
 fugas:{k:'fugas',n:'Outras fugas de óleo (motor, hidráulico)',op:FUGA,mau:['sim']},
 luzes:{k:'luzes',n:'Luzes e piscas a funcionar',op:[['sim','Sim'],['nao','Não']],mau:['nao']},
 engate:{k:'engate',n:'Engate e corrente de segurança',op:[['bom','Bom'],['folga','Com folga'],['danificado','Danificado']],mau:['folga','danificado']},
 travaoAt:{k:'travaoAt',n:'Travão do atrelado',op:[['sim','Trava bem'],['nao','Não trava bem']],mau:['nao']},
 pecas:{k:'pecas',n:'Peças de desgaste (bicos, facas, dentes)',op:[['bom','Boas'],['gasto','Gastas'],['falta','Partidas / em falta']],mau:['gasto','falta']},
 limpeza:{k:'limpeza',n:'Limpeza da máquina',op:[['limpa','Limpa'],['suja','Suja']],mau:['suja']},
 pirilampo:{k:'pirilampo',n:'Pirilampo (luz rotativa) a funcionar',op:[['sim','Sim'],['nao','Não']],mau:['nao']},
 triangulo:{k:'triangulo',n:'Triângulo de pré-sinalização',op:[['sim','Tem'],['nao','Não tem']],mau:['nao']},
 colete:{k:'colete',n:'Colete refletor',op:[['sim','Tem'],['nao','Não tem']],mau:['nao']},
 extintor:{k:'extintor',n:'Extintor dentro da validade',op:[['sim','Tem'],['nao','Não tem / fora da validade']],mau:['nao']}};
function lista(c){const L=[];
 if(c==='trator')return [            // = CK do Registo de Ponto, verificação completa (há troca de trator)
  {sec:'Níveis',itens:[I.oleoMotor,I.oleoHidr,I.comb,I.adblue]},
  {sec:'Inspeção geral (todos os dias)',itens:[I.pneus,I.fugasTravao,I.fugasCubos,I.fugas,I.limpeza]},
  {sec:'Lubrificação',lub:true},
  {sec:'Segurança',itens:[I.pirilampo,I.triangulo,I.colete]}];
 if(c==='atrelado')return [{sec:'Inspeção geral',itens:[I.pneus,I.luzes,I.engate,I.travaoAt,{...I.limpeza,n:'Limpeza'}]}];
 if(c==='maquina')return [{sec:'Inspeção geral',itens:[I.fugas,I.pecas,I.limpeza]},{sec:'Lubrificação',lub:true}];
 return [                               // carrinhas, camiões, ligeiros e viaturas de clientes
  {sec:'Níveis',itens:[I.oleoMotor,I.refrig,I.comb,...(c==='camiao'||c==='carrinha'?[I.adblue]:[])]},
  {sec:'Inspeção geral',itens:[I.pneus,I.fugas,I.luzes,{...I.limpeza,n:'Limpeza'}]},
  ...(c==='cliente'?[]:[{sec:'Segurança',itens:[I.triangulo,I.colete,...(c==='camiao'?[I.extintor]:[])]}])]}

// --- Lubrificação (Ponto: semanal a cada 40 h de motor; serviços com plano próprio) ---
const PLUB=['Eixo da frente','Eixo traseiro','Cilindros de elevação do hidráulico','Braços do hidráulico','Terceiro ponto hidráulico'];
const PLANO_BASE={id:'base',nome:'Lubrificação semanal (cada 40 h de motor)',horas:40,pontos:PLUB};
const PLANO_ATOM={id:'atom',nome:'Lubrificação do atomizador (cada 10 h)',horas:10,pontos:['Cardan e cruzetas do atomizador','Rolamentos da turbina']};
const planosLub=x=>x.cat==='trator'?[PLANO_BASE]:x.cat==='maquina'?[PLANO_ATOM]:[];

// --- Textos dos cursores (iguais ao Ponto) ---
const catNiv=v=>v<17?'abaixo':v<50?'min':v<83?'meio':'max';
const txtNiv=v=>({abaixo:'Abaixo do mínimo',min:'No mínimo',meio:'Meio (entre mínimo e máximo)',max:'No máximo'})[catNiv(v)];
function txtPct(v){const q=[[0,'Vazio'],[25,'¼'],[50,'½'],[75,'¾'],[100,'Cheio']].reduce((a,b)=>Math.abs(b[0]-v)<Math.abs(a[0]-v)?b:a);return (Math.abs(q[0]-v)<=2?q[1]:'perto de '+q[1])+' · '+v+'%'}
return {ANG,INT,fotosBase,temAcoplada,fotosAcoplada,semMotor,lista,planosLub,PLUB,catNiv,txtNiv,txtPct,I}})();
