'use strict';

let SELECOES = Array.isArray(window.COPAZAP_SELECOES) ? window.COPAZAP_SELECOES : [];
let ultimoTexto = {};
const KEY_HIST = 'copazap_historico_refinado_v1';
const KEY_STATE = 'copazap_estado_refinado_v1';

const EVENTOS = [
  {id:1, nome:'Ataque', icone:'⚽', precisaD6:true, revisavel:true},
  {id:2, nome:'Escanteio', icone:'🚩', precisaD6:true, revisavel:true},
  {id:3, nome:'Falta Direta', icone:'🥅', precisaD6:true, revisavel:true},
  {id:4, nome:'Pênalti', icone:'⚪', precisaD6:true, revisavel:true},
  {id:5, nome:'Impedimento', icone:'🚫', precisaD6:false, revisavel:false},
  {id:6, nome:'Tiro de Meta', icone:'🥅', precisaD6:false, revisavel:false},
  {id:7, nome:'Lance Neutro', icone:'🤝', precisaD6:false, revisavel:false},
  {id:8, nome:'Falta', icone:'🚨', precisaD6:false, revisavel:false},
  {id:9, nome:'Cartão Amarelo', icone:'🟨', precisaD6:false, revisavel:false},
  {id:10, nome:'Cartão Vermelho', icone:'🟥', precisaD6:false, revisavel:true},
  {id:11, nome:'Lesão', icone:'🤕', precisaD6:false, revisavel:false},
  {id:12, nome:'Lance Especial', icone:'🌟', precisaD6:true, revisavel:true},
  {id:13, nome:'VAR', icone:'🎥', precisaD6:false, revisavel:false}
];

const LANCES_ESPECIAIS = [
  'Bicicleta', 'Voleio', 'Peixinho', 'Chute de primeira', 'Escorpião', 'Trivela'
];

const ESTADIOS = [
  // BRASIL
  ['Maracanã', 'Rio de Janeiro', 'Brasil'],
  ['Neo Química Arena', 'São Paulo', 'Brasil'],
  ['Allianz Parque', 'São Paulo', 'Brasil'],
  ['Morumbi', 'São Paulo', 'Brasil'],
  ['Mineirão', 'Belo Horizonte', 'Brasil'],
  ['Arena Fonte Nova', 'Salvador', 'Brasil'],
  ['Arena da Baixada', 'Curitiba', 'Brasil'],
  ['Beira-Rio', 'Porto Alegre', 'Brasil'],

  // ARGENTINA
  ['Estadio Monumental', 'Buenos Aires', 'Argentina'],
  ['La Bombonera', 'Buenos Aires', 'Argentina'],
  ['Estadio Mario Alberto Kempes', 'Córdoba', 'Argentina'],
  ['Estadio Único Madre de Ciudades', 'Santiago del Estero', 'Argentina'],
  ['Estadio Libertadores de América', 'Avellaneda', 'Argentina'],
  ['Estadio Presidente Perón', 'Avellaneda', 'Argentina'],

  // ESTADOS UNIDOS
  ['MetLife Stadium', 'East Rutherford', 'Estados Unidos'],
  ['AT&T Stadium', 'Arlington', 'Estados Unidos'],
  ['SoFi Stadium', 'Inglewood', 'Estados Unidos'],
  ['Mercedes-Benz Stadium', 'Atlanta', 'Estados Unidos'],
  ['Hard Rock Stadium', 'Miami Gardens', 'Estados Unidos'],
  ['Lumen Field', 'Seattle', 'Estados Unidos'],

  // MÉXICO
  ['Estadio Azteca', 'Cidade do México', 'México'],
  ['Estadio BBVA', 'Guadalupe', 'México'],
  ['Estadio Akron', 'Zapopan', 'México'],
  ['Estadio Jalisco', 'Guadalajara', 'México'],
  ['Estadio Universitario', 'San Nicolás de los Garza', 'México'],
  ['Estadio Nemesio Díez', 'Toluca', 'México'],

  // CANADÁ
  ['BC Place', 'Vancouver', 'Canadá'],
  ['BMO Field', 'Toronto', 'Canadá'],
  ['Commonwealth Stadium', 'Edmonton', 'Canadá'],
  ['Olympic Stadium', 'Montreal', 'Canadá'],
  ['Mosaic Stadium', 'Regina', 'Canadá'],
  ['Princess Auto Stadium', 'Winnipeg', 'Canadá'],

  // INGLATERRA
  ['Wembley Stadium', 'Londres', 'Inglaterra'],
  ['Old Trafford', 'Manchester', 'Inglaterra'],
  ['Anfield', 'Liverpool', 'Inglaterra'],
  ['Emirates Stadium', 'Londres', 'Inglaterra'],
  ['Etihad Stadium', 'Manchester', 'Inglaterra'],
  ['St James’ Park', 'Newcastle', 'Inglaterra'],

  // ESPANHA
  ['Santiago Bernabéu', 'Madrid', 'Espanha'],
  ['Camp Nou', 'Barcelona', 'Espanha'],
  ['Metropolitano', 'Madrid', 'Espanha'],
  ['Estadio de La Cartuja', 'Sevilha', 'Espanha'],
  ['San Mamés', 'Bilbao', 'Espanha'],
  ['Mestalla', 'Valência', 'Espanha'],

  // FRANÇA
  ['Stade de France', 'Saint-Denis', 'França'],
  ['Parc des Princes', 'Paris', 'França'],
  ['Orange Vélodrome', 'Marselha', 'França'],
  ['Groupama Stadium', 'Lyon', 'França'],
  ['Stade Pierre-Mauroy', 'Lille', 'França'],
  ['Stade Geoffroy-Guichard', 'Saint-Étienne', 'França'],

  // ALEMANHA
  ['Olympiastadion Berlin', 'Berlim', 'Alemanha'],
  ['Allianz Arena', 'Munique', 'Alemanha'],
  ['Signal Iduna Park', 'Dortmund', 'Alemanha'],
  ['Veltins-Arena', 'Gelsenkirchen', 'Alemanha'],
  ['Volksparkstadion', 'Hamburgo', 'Alemanha'],
  ['Deutsche Bank Park', 'Frankfurt', 'Alemanha'],

  // ITÁLIA
  ['San Siro', 'Milão', 'Itália'],
  ['Stadio Olimpico', 'Roma', 'Itália'],
  ['Allianz Stadium', 'Turim', 'Itália'],
  ['Stadio Diego Armando Maradona', 'Nápoles', 'Itália'],
  ['Stadio Artemio Franchi', 'Florença', 'Itália'],
  ['Stadio Luigi Ferraris', 'Gênova', 'Itália'],

  // PORTUGAL
  ['Estádio da Luz', 'Lisboa', 'Portugal'],
  ['Estádio do Dragão', 'Porto', 'Portugal'],
  ['Estádio José Alvalade', 'Lisboa', 'Portugal'],
  ['Estádio Municipal de Braga', 'Braga', 'Portugal'],
  ['Estádio D. Afonso Henriques', 'Guimarães', 'Portugal'],
  ['Estádio Algarve', 'Faro/Loulé', 'Portugal'],

  // JAPÃO
  ['Japan National Stadium', 'Tóquio', 'Japão'],
  ['Saitama Stadium 2002', 'Saitama', 'Japão'],
  ['Nissan Stadium', 'Yokohama', 'Japão'],
  ['Panasonic Stadium Suita', 'Osaka', 'Japão'],
  ['Toyota Stadium', 'Toyota', 'Japão'],
  ['Noevir Stadium Kobe', 'Kobe', 'Japão'],

  // COREIA DO SUL
  ['Seoul World Cup Stadium', 'Seul', 'Coreia do Sul'],
  ['Busan Asiad Main Stadium', 'Busan', 'Coreia do Sul'],
  ['Daegu Stadium', 'Daegu', 'Coreia do Sul'],
  ['Incheon Munhak Stadium', 'Incheon', 'Coreia do Sul'],
  ['Suwon World Cup Stadium', 'Suwon', 'Coreia do Sul'],
  ['Jeonju World Cup Stadium', 'Jeonju', 'Coreia do Sul'],

  // CHINA
  ['Beijing National Stadium', 'Pequim', 'China'],
  ['Shanghai Stadium', 'Xangai', 'China'],
  ['Tianhe Stadium', 'Guangzhou', 'China'],
  ['Workers’ Stadium', 'Pequim', 'China'],
  ['Nanjing Olympic Sports Center', 'Nanjing', 'China'],
  ['Shenzhen Universiade Sports Centre', 'Shenzhen', 'China'],

  // AUSTRÁLIA
  ['Melbourne Cricket Ground', 'Melbourne', 'Austrália'],
  ['Stadium Australia', 'Sydney', 'Austrália'],
  ['Suncorp Stadium', 'Brisbane', 'Austrália'],
  ['Optus Stadium', 'Perth', 'Austrália'],
  ['Adelaide Oval', 'Adelaide', 'Austrália'],
  ['AAMI Park', 'Melbourne', 'Austrália'],

  // ÁFRICA DO SUL
  ['FNB Stadium', 'Joanesburgo', 'África do Sul'],
  ['Cape Town Stadium', 'Cidade do Cabo', 'África do Sul'],
  ['Moses Mabhida Stadium', 'Durban', 'África do Sul'],
  ['Loftus Versfeld Stadium', 'Pretória', 'África do Sul'],
  ['Nelson Mandela Bay Stadium', 'Gqeberha', 'África do Sul'],
  ['Mbombela Stadium', 'Nelspruit', 'África do Sul'],

  // MARROCOS
  ['Stade Mohammed V', 'Casablanca', 'Marrocos'],
  ['Stade Moulay Abdellah', 'Rabat', 'Marrocos'],
  ['Grand Stade de Tanger', 'Tânger', 'Marrocos'],
  ['Grand Stade d’Agadir', 'Agadir', 'Marrocos'],
  ['Stade de Marrakech', 'Marrakech', 'Marrocos'],
  ['Stade de Fès', 'Fès', 'Marrocos'],

  // ARÁBIA SAUDITA
  ['King Fahd International Stadium', 'Riad', 'Arábia Saudita'],
  ['King Abdullah Sports City', 'Jeddah', 'Arábia Saudita'],
  ['Mrsool Park', 'Riad', 'Arábia Saudita'],
  ['Prince Faisal bin Fahd Stadium', 'Riad', 'Arábia Saudita'],
  ['Prince Abdullah Al Faisal Stadium', 'Jeddah', 'Arábia Saudita'],
  ['Prince Mohamed bin Fahd Stadium', 'Dammam', 'Arábia Saudita']
];;

const CLIMAS = ['☀️ Ensolarado','⛅ Nublado','🌧️ Chuva','💨 Muito vento','🌫️ Neblina','🌨️ Frio intenso'];

const NARRACOES = {
  'Ataque':['A seleção avança trocando passes com velocidade.','O time aperta a saída adversária e chega perto da área.','A bola chega pelo lado do campo e a defesa se fecha.'],
  'Escanteio':['Escanteio cobrado na área.','A bola vai fechada para a pequena área.','O time levanta a bola buscando o cabeceio.'],
  'Falta Direta':['A barreira está formada e o goleiro organiza a defesa.','Falta perigosa perto da área.','O cobrador toma distância para bater direto.'],
  'Pênalti':['O estádio prende a respiração.','O cobrador ajeita a bola na marca penal.','É momento de muita pressão.'],
  'Impedimento':['O bandeira levanta o braço imediatamente.','A defesa sobe em linha e pega o ataque adiantado.','O lance é parado por posição irregular.'],
  'Tiro de Meta':['A bola sai pela linha de fundo.','O goleiro prepara a reposição.','O lance perde força e termina em tiro de meta.'],
  'Lance Neutro':['A bola fica presa no meio-campo.','As equipes disputam espaço sem perigo.','O lance não evolui e a marcação leva a melhor.'],
  'Falta':['O juiz marca falta e acalma os jogadores.','Contato no meio-campo, falta marcada.','A jogada é parada após disputa forte.'],
  'Cartão Amarelo':['Entrada atrasada. O árbitro vai ao bolso.','Falta dura e cartão amarelo aplicado.','O juiz entende que houve imprudência.'],
  'Cartão Vermelho':['Entrada muito forte. O árbitro expulsa.','Lance grave e cartão vermelho direto.','O juiz não hesita e mostra o vermelho.'],
  'Lesão':['O jogador fica caído e pede atendimento.','O departamento médico entra rapidamente.','Preocupação no gramado.'],
  'Lance Especial':['O lance começa com cara de jogada histórica.','A torcida levanta com uma tentativa plástica.','Momento de habilidade e coragem.'],
  'VAR':['O árbitro recebe aviso na cabine.','O lance será revisado pelo VAR.','A partida para para checagem de vídeo.']
};

const $ = id => document.getElementById(id);
const rand = n => Math.floor(Math.random() * n);
const choose = arr => arr[rand(arr.length)];
const now = () => new Date().toLocaleString('pt-BR');
const code = () => Array.from({length:6}, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[rand(36)]).join('');
const slug = s => String(s || '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]+/g,'-').replace(/^-|-$/g,'') || 'GERAL';
const displayTeam = s => String(s || '').trim() || 'Seleção não informada';

function getHist(){ try { return JSON.parse(localStorage.getItem(KEY_HIST) || '[]'); } catch { return []; } }
function setHist(h){ localStorage.setItem(KEY_HIST, JSON.stringify(h)); }
function addHist(r){ const h=getHist(); h.push(r); setHist(h); renderHistorico(); }
function findReg(chave){ return getHist().find(r => r.chave === chave); }
function getState(){ try { return JSON.parse(localStorage.getItem(KEY_STATE) || '{}'); } catch { return {}; } }
function setState(s){ localStorage.setItem(KEY_STATE, JSON.stringify(s)); }
function copyText(t){ if(!t) return alert('Nada para copiar ainda.'); navigator.clipboard.writeText(t).then(()=>alert('Copiado.')).catch(()=>alert('Não foi possível copiar automaticamente. Selecione e copie manualmente.')); }

function init(){
  if(!SELECOES.length){ alert('Base de elencos não encontrada. Confira js/database.js.'); }
  SELECOES.sort((a,b)=>a.pais.localeCompare(b.pais));
  bind();
  preencherSelectsSelecao();
  renderTabelaEventos();
  renderHistorico();
}

function bind(){
  $('btnSortearSelecoes').onclick = sortearSelecoes;
  $('btnCopiarSelecoes').onclick = () => copyText(ultimoTexto.selecoes);
  $('btnGerarGrupos').onclick = gerarGrupos;
  $('btnCopiarGrupos').onclick = () => copyText(ultimoTexto.grupos);
  $('btnGerarTabela').onclick = gerarTabela;
  $('btnCopiarTabela').onclick = () => copyText(ultimoTexto.tabela);
  $('btnAbrirPartida').onclick = abrirPartida;
  $('btnCopiarAbertura').onclick = () => copyText(ultimoTexto.abertura);
  $('btnD6').onclick = rolarD6;
  $('btnCopiarD6').onclick = () => copyText(ultimoTexto.d6);
  $('btnEvento').onclick = sortearEvento;
  $('btnCopiarEvento').onclick = () => copyText(ultimoTexto.evento);
  $('btnNPC').onclick = gerarJogadaNPC;
  $('btnCopiarNPC').onclick = () => copyText(ultimoTexto.npc);
  $('btnSortearJogador').onclick = sortearJogadorTela;
  $('btnVerElenco').onclick = verElenco;
  $('btnCopiarJogador').onclick = () => copyText(ultimoTexto.jogador);
  $('btnPenalti').onclick = cobrarPenalti;
  $('btnCopiarPenalti').onclick = () => copyText(ultimoTexto.penalti);
  $('btnAtualizarHistorico').onclick = renderHistorico;
  $('btnExportar').onclick = exportar;
  $('importarArquivo').onchange = importar;
  $('btnLimparHistorico').onclick = limparHistorico;
  $('btnGerarSumula').onclick = gerarSumula;
  $('btnCopiarSumula').onclick = () => copyText(ultimoTexto.sumula);
}

function preencherSelectsSelecao(){
  const opts = SELECOES.map(s => `<option value="${s.codigo}">${s.pais} (${s.codigo})</option>`).join('');
  $('playerSelecao').innerHTML = opts;
}

function shuffle(arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){ const j=rand(i+1); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

function sortearSelecoes(){
  const total = Number($('totalSelecoes').value);
  const por = Number($('selecoesPorJogador').value);
  const nomes = $('participantes').value.split('\n').map(x=>x.trim()).filter(Boolean);
  const sorteadas = shuffle(SELECOES).slice(0,total);
  const donos = {};
  let idx = 0;
  nomes.forEach(nome => {
    for(let k=0;k<por && idx<sorteadas.length;k++){
      donos[sorteadas[idx].codigo] = nome;
      idx++;
    }
  });
  for(; idx<sorteadas.length; idx++) donos[sorteadas[idx].codigo] = 'NPC';
  const state = getState();
  state.selecoesCopa = sorteadas.map(s=>s.codigo);
  state.donos = donos;
  state.totalSelecoes = total;
  state.selecoesPorJogador = por;
  setState(state);
  renderSelecoes(sorteadas, donos);
  ultimoTexto.selecoes = montarTextoSelecoes(sorteadas, donos, total, por);
}

function renderSelecoes(lista, donos){
  const agrupado = {};
  lista.forEach(s => { const d=donos[s.codigo] || 'NPC'; (agrupado[d] ||= []).push(s); });
  $('resultadoSelecoes').innerHTML = Object.entries(agrupado).map(([d,teams]) => `<div class="mini-card"><h4>${d}</h4>${teams.map(t=>`<p><strong>${t.pais}</strong> <span class="badge">${t.codigo}</span></p>`).join('')}</div>`).join('');
}

function montarTextoSelecoes(lista, donos, total, por){
  const agrupado = {};
  lista.forEach(s => { const d=donos[s.codigo] || 'NPC'; (agrupado[d] ||= []).push(s); });
  return `🏆 COPAZAP — SELEÇÕES SORTEADAS\n\nFormato: ${total} seleções\nDistribuição: ${por} por jogador\n\n` + Object.entries(agrupado).map(([d,teams]) => `${d}:\n${teams.map(t=>`- ${t.pais} (${t.codigo})`).join('\n')}`).join('\n\n');
}

function currentTeams(){
  const state=getState();
  const codes = state.selecoesCopa || SELECOES.map(s=>s.codigo).slice(0,48);
  return codes.map(c => SELECOES.find(s=>s.codigo===c)).filter(Boolean);
}

function gerarGrupos(){
  const teams = shuffle(currentTeams());
  if(teams.length % 4 !== 0) return alert('A quantidade de seleções precisa ser divisível por 4.');
  const grupos=[];
  for(let i=0;i<teams.length;i+=4){ grupos.push({letra:String.fromCharCode(65 + grupos.length), times:teams.slice(i,i+4)}); }
  const state=getState(); state.grupos = grupos.map(g=>({letra:g.letra, codigos:g.times.map(t=>t.codigo)})); setState(state);
  renderGrupos(grupos);
  ultimoTexto.grupos = '🏆 COPAZAP — GRUPOS SORTEADOS\n\n' + grupos.map(g=>`GRUPO ${g.letra}\n${g.times.map(t=>`- ${t.pais} (${t.codigo})`).join('\n')}`).join('\n\n');
}

function renderGrupos(grupos){
  $('grupos').innerHTML = grupos.map(g=>`<div class="mini-card"><h4>Grupo ${g.letra}</h4>${g.times.map(t=>`<p><strong>${t.pais}</strong> <span class="badge">${t.codigo}</span></p>`).join('')}</div>`).join('');
}

function getGruposFromState(){
  const state=getState();
  return (state.grupos||[]).map(g=>({letra:g.letra, times:g.codigos.map(c=>SELECOES.find(s=>s.codigo===c)).filter(Boolean)}));
}

function gerarTabela(){
  const grupos = getGruposFromState();
  if(!grupos.length) return alert('Gere os grupos primeiro.');
  const donos = getState().donos || {};
  const rows=[];
  grupos.forEach(g=>{
    const t=g.times;
    const jogos=[[t[0],t[1]],[t[2],t[3]],[t[0],t[2]],[t[1],t[3]],[t[0],t[3]],[t[1],t[2]]];
    jogos.sort((a,b)=>scoreJogo(b,donos)-scoreJogo(a,donos));
    jogos.forEach((j,i)=>rows.push({grupo:g.letra, rodada:i+1, a:j[0], b:j[1], donoA:donos[j[0].codigo]||'NPC', donoB:donos[j[1].codigo]||'NPC'}));
  });
  $('tabelaJogos').innerHTML = `<table><thead><tr><th>Grupo</th><th>Jogo</th><th>Controle</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.grupo}</td><td>${r.a.pais} x ${r.b.pais}</td><td>${r.donoA} x ${r.donoB}</td></tr>`).join('')}</tbody></table>`;
  ultimoTexto.tabela = '🏆 COPAZAP — TABELA\n\n' + rows.map(r=>`Grupo ${r.grupo}: ${r.a.pais} x ${r.b.pais} (${r.donoA} x ${r.donoB})`).join('\n');
}
function scoreJogo(j,donos){ return (donos[j[0].codigo] && donos[j[0].codigo] !== 'NPC' ? 1 : 0) + (donos[j[1].codigo] && donos[j[1].codigo] !== 'NPC' ? 1 : 0); }

function abrirPartida(){
  const a=$('timeA').value.trim(), b=$('timeB').value.trim(), juiz=$('juizAbertura').value.trim() || 'Não informado';
  if(!a || !b) return alert('Informe as duas seleções.');
  const est=choose(ESTADIOS), clima=choose(CLIMAS), comeca=choose([a,b]);
  const ordem = Array.from({length:6}, (_,i) => (i%2===0 ? comeca : (comeca===a?b:a)));
  const texto = `🏆 COPAZAP — ABERTURA DA PARTIDA\n\n🌍 Copa estilo WhatsApp\n🏟 Estádio: ${est[0]}\n📍 Cidade: ${est[1]} — ${est[2]}\n🌦 Clima: ${clima}\n⚖️ Juiz: ${juiz}\n\n${a}\n🆚\n${b}\n\n🎯 Começa: ${comeca}\n\nOrdem dos 6 lances:\n${ordem.map((t,i)=>`${i+1}. VEZ DO ${t.toUpperCase()}`).join('\n')}\n\nQue comece a partida!`;
  $('aberturaPartida').textContent = texto; ultimoTexto.abertura = texto;
}

function rolarD6(){
  const r = {
    modulo:'D6', partida:$('d6Partida').value.trim(), rodada:$('d6Rodada').value.trim(), selecao:$('d6Selecao').value.trim(), jogador:$('d6Jogador').value.trim(), juiz:$('d6Juiz').value.trim(), tipo:$('d6Tipo').value.trim(), numero:$('d6Numero').value.trim(), resultado:rand(6)+1, codigo:code(), dataHora:now()
  };
  const oficial = !!(r.tipo && r.numero);
  if(r.numero && (+r.numero < 1 || +r.numero > 99)) return alert('O número da jogada deve ser entre 1 e 99.');
  if(oficial){
    r.chave = `D6|${slug(r.partida)}|R${slug(r.rodada)}|${slug(r.selecao)}|${slug(r.tipo)}|${r.numero}`;
    const ex = findReg(r.chave); if(ex){ mostrarD6(ex, true); return; }
    addHist(r);
  }
  mostrarD6(r, false, oficial);
}

function mostrarD6(r,repetido,oficial=true){
  const status = repetido ? '❌ JOGADA JÁ REGISTRADA' : (oficial ? '✔️ ROLAGEM OFICIAL' : '🎲 ROLAGEM SIMPLES');
  const lines = ['🏆 COPAZAP — ROLAGEM D6',''];
  if(r.partida) lines.push(`⚽ Partida: ${r.partida}`);
  if(r.rodada) lines.push(`🔁 Rodada/Lance: ${r.rodada}`);
  if(r.selecao) lines.push(`🌐 Seleção: ${r.selecao}`);
  if(r.jogador) lines.push(`👤 Jogador: ${r.jogador}`);
  if(r.juiz) lines.push(`⚖️ Juiz: ${r.juiz}`);
  if(r.tipo || r.numero) lines.push('', `🎯 Jogada: ${r.tipo || 'Sem tipo'} ${r.numero || ''}`.trim());
  lines.push('', `🎲 D6: ${r.resultado}`, '', `🔑 Código: ${r.codigo}`, `🕒 Data/Hora: ${r.dataHora}`, '', status);
  const texto = lines.join('\n'); $('resultadoD6').textContent=texto; ultimoTexto.d6=texto;
}

function renderTabelaEventos(){
  $('tabelaEventos').innerHTML = EVENTOS.map(e=>`<div class="event-item"><b>${e.icone} ${e.id} — ${e.nome}</b><br>${regraBase(e, '[seleção]', '[adversário]')}</div>`).join('');
}

function regraBase(ev, team, adv){
  switch(ev.nome){
    case 'Ataque': return `${team} ataca. Role D6 de ataque e D6 de defesa do adversário. Maior resultado vence; empate não gera gol.`;
    case 'Escanteio': return `Escanteio para ${team}. D6: 1-4 sem gol, 5-6 gol de ${team}.`;
    case 'Falta Direta': return `${team} sofreu falta perto da área e vai cobrar. D6: 1-4 sem gol, 5-6 gol de ${team}.`;
    case 'Pênalti': return `Pênalti para ${team}. D6: 1-3 perdeu, 4-6 gol de ${team}.`;
    case 'Impedimento': return `Impedimento de ${team}. Lance anulado. Sem D6.`;
    case 'Tiro de Meta': return `A jogada de ${team} termina em tiro de meta para o adversário. Sem D6.`;
    case 'Lance Neutro': return `Nada decisivo acontece. Sem D6.`;
    case 'Falta': return `Falta a favor de ${team} no meio-campo. Lance parado, sem chute direto.`;
    case 'Cartão Amarelo': return `${adv} comete falta em ${team}. Sorteie jogador do adversário para receber amarelo.`;
    case 'Cartão Vermelho': return `${adv} comete falta grave em ${team}. Sorteie jogador do adversário para receber vermelho.`;
    case 'Lesão': return `Jogador de ${team} sofre lesão. Sorteie jogador e role D6 para duração: 1-3 sai da partida, 4-5 perde próximo jogo, 6 perde dois jogos.`;
    case 'Lance Especial': return `Lance especial para ${team}. Primeiro D6 define o lance: 1 Bicicleta, 2 Voleio, 3 Peixinho, 4 Chute de primeira, 5 Escorpião, 6 Trivela. Depois role D6 para concluir: 1-4 sem gol, 5-6 gol especial de ${team}.`;
    case 'VAR': return `VAR revisa o último lance revisável da mesma partida. Se não houver, vira lance neutro.`;
    default: return '';
  }
}

function lerBaseEvento(prefix='ev'){
  return {
    partida:$(prefix+'Partida').value.trim(),
    rodada:$(prefix+'Rodada').value.trim(),
    selecao:$(prefix+'Selecao').value.trim(),
    adversario:$(prefix+'Adversario') ? $(prefix+'Adversario').value.trim() : '',
    juiz:$(prefix+'Juiz').value.trim()
  };
}

function sortearEvento(){
  const base = lerBaseEvento('ev');
  const ev = choose(EVENTOS);
  const reg = criarRegistroEvento(base, ev, false);
  addHist(reg);
  mostrarEvento(reg, false);
}

function criarRegistroEvento(base, ev, npc=false){
  const team = displayTeam(base.selecao);
  const adv = displayTeam(base.adversario || 'adversário');
  let jogador = '', jogadorAlvo = '', lanceEspecial='', d6Lance='', varResultado='', npcResolucao='';
  if(ev.nome === 'Cartão Amarelo' || ev.nome === 'Cartão Vermelho'){
    const sorteado = sortearJogadorPorNome(base.adversario || base.selecao, 'ANY');
    jogadorAlvo = sorteado ? formatPlayer(sorteado) : 'sorteie no Gerador de Jogadores';
  }
  if(ev.nome === 'Lesão'){
    const sorteado = sortearJogadorPorNome(base.selecao, 'ANY');
    jogadorAlvo = sorteado ? formatPlayer(sorteado) : 'sorteie no Gerador de Jogadores';
  }
  if(ev.nome === 'Ataque' || ev.nome === 'Escanteio' || ev.nome === 'Falta Direta' || ev.nome === 'Pênalti' || ev.nome === 'Lance Especial'){
    const filt = ev.nome === 'Ataque' || ev.nome === 'Pênalti' || ev.nome === 'Lance Especial' || ev.nome === 'Falta Direta' ? 'OFENSIVO' : 'ANY';
    const sorteado = sortearJogadorPorNome(base.selecao, filt);
    jogador = sorteado ? formatPlayer(sorteado) : '';
  }
  if(ev.nome === 'Lance Especial'){
    d6Lance = rand(6)+1;
    lanceEspecial = LANCES_ESPECIAIS[d6Lance-1];
  }
  if(ev.nome === 'VAR'){
    varResultado = resolverVAR(base.partida);
  }
  if(npc){ npcResolucao = resolverNPC(ev, team, adv); }
  const regra = regraBase(ev, team, adv);
  return {modulo:npc?'NPC':'Evento', partida:base.partida, rodada:base.rodada, selecao:base.selecao, adversario:base.adversario, juiz:base.juiz, eventoId:ev.id, eventoNome:ev.nome, eventoIcone:ev.icone, regra, narracao:choose(NARRACOES[ev.nome]||['']), jogador, jogadorAlvo, d6Lance, lanceEspecial, varResultado, npcResolucao, codigo:code(), dataHora:now(), chave:`${npc?'NPC':'EV'}|${slug(base.partida)}|${Date.now()}|${code()}`};
}

function mostrarEvento(r, repetido=false){
  const team = displayTeam(r.selecao).toUpperCase();
  const extras = [];
  if(r.jogador) extras.push(`👤 Jogador provável: ${r.jogador}`);
  if(r.jogadorAlvo) extras.push(`👤 Jogador envolvido: ${r.jogadorAlvo}`);
  if(r.lanceEspecial) extras.push(`🌟 Lance plástico: D6 ${r.d6Lance} — ${r.lanceEspecial}`);
  if(r.varResultado) extras.push(`🎥 Resultado do VAR: ${r.varResultado}`);
  const texto = `🏆 COPAZAP — EVENTO\n\n=========================\n🎯 VEZ DO ${team}\n=========================\n\n⚽ Partida: ${r.partida || 'Não informada'}\n${r.adversario?`🆚 Adversário: ${r.adversario}\n`:''}${r.rodada?`🔁 Rodada/Lance: ${r.rodada}\n`:''}${r.juiz?`⚖️ Juiz: ${r.juiz}\n`:''}\n🎯 Evento: ${r.eventoIcone} ${r.eventoId} — ${r.eventoNome}\n🎙️ Narração: ${r.narracao}\n${extras.length?extras.join('\n')+'\n':''}\n📌 Regra: ${r.regra}\n\n🔑 Código: ${r.codigo}\n🕒 Data/Hora: ${r.dataHora}\n\n${repetido?'❌ EVENTO JÁ REGISTRADO':'✔️ EVENTO REGISTRADO'}`;
  $('resultadoEvento').textContent = texto; ultimoTexto.evento = texto;
}

function resolverVAR(partida){
  const revisaveis = ['Ataque','Escanteio','Falta Direta','Pênalti','Lance Especial','Cartão Vermelho'];
  const h = getHist().slice().reverse();
  const last = h.find(r => r.modulo && ['Evento','NPC'].includes(r.modulo) && r.eventoNome && r.eventoNome !== 'VAR' && revisaveis.includes(r.eventoNome) && (!partida || slug(r.partida) === slug(partida)));
  if(!last) return 'Não havia lance revisável. O VAR vira lance neutro.';
  const opts = {
    'Ataque':['Gol confirmado, se o ataque havia marcado.','Impedimento detectado: gol anulado, se havia gol.','Defesa confirmada. O lance segue sem mudança.'],
    'Escanteio':['Lance confirmado.','Falta de ataque marcada. Gol anulado, se havia gol.','Escanteio mantido sem alteração.'],
    'Falta Direta':['Cobrança confirmada.','A falta foi fora da zona perigosa. Sem gol.','Barreira em posição legal. Lance mantido.'],
    'Pênalti':['Pênalti confirmado.','Pênalti cancelado pelo VAR.','Invasão na área: cobrança deve ser repetida.'],
    'Lance Especial':['Gol confirmado, se havia gol.','Impedimento: gol anulado, se havia gol.','Lance confirmado sem alteração.'],
    'Cartão Vermelho':['Cartão vermelho mantido.','Vermelho alterado para amarelo.','Cartão retirado após revisão.']
  };
  return `Revisou ${last.eventoNome} de ${last.selecao || 'seleção anterior'}: ${choose(opts[last.eventoNome])}`;
}

function gerarJogadaNPC(){
  const base = lerBaseEvento('npc');
  if(!base.selecao) return alert('Informe a seleção NPC.');
  const ev = choose(EVENTOS);
  const reg = criarRegistroEvento(base, ev, true);
  addHist(reg);
  mostrarNPC(reg);
}

function resolverNPC(ev, team, adv){
  if(ev.nome === 'Ataque'){
    const a=rand(6)+1, d=rand(6)+1;
    if(a>d) return `🤖 Ataque NPC D6=${a} x Defesa ${adv} D6=${d}. Resultado: gol de ${team}.`;
    if(a<d) return `🤖 Ataque NPC D6=${a} x Defesa ${adv} D6=${d}. Resultado: defesa/corte de ${adv}.`;
    return `🤖 Ataque NPC D6=${a} x Defesa ${adv} D6=${d}. Resultado: empate, sem gol.`;
  }
  if(ev.nome === 'Escanteio'){
    const d=rand(6)+1; return `🤖 Escanteio D6=${d}. Resultado: ${d>=5 ? 'gol de '+team : 'sem gol'}.`;
  }
  if(ev.nome === 'Falta Direta'){
    const d=rand(6)+1; return `🤖 Falta direta D6=${d}. Resultado: ${d>=5 ? 'gol de '+team : 'sem gol'}.`;
  }
  if(ev.nome === 'Pênalti'){
    const d=rand(6)+1; return `🤖 Pênalti D6=${d}. Resultado: ${d>=4 ? 'gol de '+team : 'perdeu'}.`;
  }
  if(ev.nome === 'Lance Especial'){
    const d=rand(6)+1; return `🤖 Conclusão do lance especial D6=${d}. Resultado: ${d>=5 ? 'gol especial de '+team : 'sem gol'}.`;
  }
  if(ev.nome === 'Lesão'){
    const d=rand(6)+1; return `🤖 Lesão D6=${d}. ${d<=3?'Sai da partida.':d<=5?'Perde o próximo jogo.':'Perde dois jogos.'}`;
  }
  return '🤖 Evento NPC sem rolagem adicional.';
}

function mostrarNPC(r){
  const team = displayTeam(r.selecao).toUpperCase();
  const extras=[];
  if(r.jogador) extras.push(`👤 Jogador provável: ${r.jogador}`);
  if(r.jogadorAlvo) extras.push(`👤 Jogador envolvido: ${r.jogadorAlvo}`);
  if(r.lanceEspecial) extras.push(`🌟 Lance plástico: D6 ${r.d6Lance} — ${r.lanceEspecial}`);
  if(r.varResultado) extras.push(`🎥 Resultado do VAR: ${r.varResultado}`);
  if(r.npcResolucao) extras.push(r.npcResolucao);
  const texto = `🤖 COPAZAP — JOGADA NPC\n\n=========================\n🎯 VEZ DO ${team}\n=========================\n\n⚽ Partida: ${r.partida || 'Não informada'}\n${r.adversario?`🆚 Adversário: ${r.adversario}\n`:''}${r.rodada?`🔁 Rodada/Lance: ${r.rodada}\n`:''}${r.juiz?`⚖️ Juiz: ${r.juiz}\n`:''}\n🎯 Evento: ${r.eventoIcone} ${r.eventoId} — ${r.eventoNome}\n🎙️ Narração: ${r.narracao}\n${extras.length?extras.join('\n')+'\n':''}\n📌 Regra: ${r.regra}\n\n🔑 Código: ${r.codigo}\n🕒 Data/Hora: ${r.dataHora}\n\n✔️ JOGADA NPC REGISTRADA`;
  $('resultadoNPC').textContent = texto; ultimoTexto.npc = texto;
}

function getTeamByNameOrCode(value){
  const s = slug(value);
  return SELECOES.find(t => slug(t.codigo)===s || slug(t.pais)===s || slug(`${t.pais} ${t.codigo}`)===s) || null;
}
function playersByFilter(team, filter){
  if(!team) return [];
  let arr = team.jogadores || [];
  if(filter === 'ANY') return arr;
  if(filter === 'OFENSIVO') return arr.filter(p=>['MF','FW'].includes(p.posicao));
  if(filter === 'DEFENSIVO') return arr.filter(p=>['GK','DF'].includes(p.posicao));
  return arr.filter(p=>p.posicao === filter);
}
function sortearJogadorPorNome(teamName, filter='ANY'){
  const team = getTeamByNameOrCode(teamName);
  const arr = playersByFilter(team, filter);
  if(!arr.length) return null;
  const p = choose(arr);
  return {...p, selecao: team.pais, codigoSelecao: team.codigo};
}
function formatPlayer(p){ return `${p.nome} #${p.numero} (${p.posicao}) — ${p.selecao || ''}`; }

function sortearJogadorTela(){
  const codeTeam = $('playerSelecao').value;
  const filter = $('playerFiltro').value;
  const motivo = $('playerMotivo').value;
  const partida = $('playerPartida').value.trim();
  const team = SELECOES.find(t=>t.codigo === codeTeam);
  const arr = playersByFilter(team, filter);
  if(!arr.length) return alert('Nenhum jogador encontrado para esse filtro.');
  const p = choose(arr);
  const reg = {modulo:'Jogador', partida, selecao:team.pais, jogador:p.nome, posicao:p.posicao, numero:p.numero, clube:p.clube, motivo, filtro:filter, codigo:code(), dataHora:now(), chave:`PLAYER|${Date.now()}|${code()}`};
  addHist(reg);
  const texto = `🏆 COPAZAP — JOGADOR SORTEADO\n\n🌐 Seleção: ${team.pais} (${team.codigo})\n🎯 Motivo: ${motivo}\n🔎 Filtro: ${labelFiltro(filter)}\n\n👤 Jogador: ${p.nome}\n#️⃣ Número: ${p.numero}\n📌 Posição: ${p.posicao}\n👕 Nome na camisa: ${p.nomeCamisa}\n🏟 Clube: ${p.clube}\n${partida?`\n⚽ Partida: ${partida}`:''}\n\n🔑 Código: ${reg.codigo}\n🕒 Data/Hora: ${reg.dataHora}`;
  $('resultadoJogador').textContent = texto; ultimoTexto.jogador = texto;
}
function labelFiltro(f){ return ({ANY:'Qualquer jogador',GK:'Goleiro',DF:'Defensor/Zagueiro',MF:'Meia',FW:'Atacante',OFENSIVO:'Ofensivo (MF/FW)',DEFENSIVO:'Defensivo (GK/DF)'})[f] || f; }
function verElenco(){
  const team = SELECOES.find(t=>t.codigo === $('playerSelecao').value);
  if(!team) return;
  $('elencoBox').innerHTML = `<h3>${team.pais} (${team.codigo}) — Técnico: ${team.tecnico}</h3><table><thead><tr><th>#</th><th>Pos</th><th>Nome</th><th>Camisa</th><th>Clube</th></tr></thead><tbody>${team.jogadores.map(p=>`<tr><td>${p.numero}</td><td>${p.posicao}</td><td>${p.nome}</td><td>${p.nomeCamisa}</td><td>${p.clube}</td></tr>`).join('')}</tbody></table>`;
}

function cobrarPenalti(){
  const partida=$('penPartida').value.trim(), selecao=$('penSelecao').value.trim(), numero=$('penNumero').value.trim(), jogador=$('penJogador').value.trim();
  if(!partida || !selecao || !numero) return alert('Preencha partida, seleção e número da cobrança.');
  const chave=`PEN|${slug(partida)}|${slug(selecao)}|${numero}`;
  const ex=findReg(chave); if(ex){ mostrarPenalti(ex,true); return; }
  const d=rand(6)+1;
  const reg={modulo:'Pênalti',partida,selecao,numero,jogador,resultado:d,conclusao:d>=4?'GOL':'PERDEU',codigo:code(),dataHora:now(),chave};
  addHist(reg); mostrarPenalti(reg,false);
}
function mostrarPenalti(r,repetido){
  const texto=`🏆 COPAZAP — DISPUTA DE PÊNALTIS\n\n⚽ Partida: ${r.partida}\n🌐 Seleção: ${r.selecao}\n${r.jogador?`👤 Cobrador: ${r.jogador}\n`:''}🥅 Cobrança: ${r.numero}\n🎲 D6: ${r.resultado}\n📌 Resultado: ${r.conclusao}\n\n🔑 Código: ${r.codigo}\n🕒 Data/Hora: ${r.dataHora}\n\n${repetido?'❌ COBRANÇA JÁ REGISTRADA':'✔️ COBRANÇA OFICIAL'}`;
  $('resultadoPenalti').textContent=texto; ultimoTexto.penalti=texto;
}

function renderHistorico(){
  const h=getHist();
  if(!h.length){ $('historico').innerHTML='<p class="hint">Nenhum registro ainda.</p>'; return; }
  $('historico').innerHTML = `<table><thead><tr><th>Data/Hora</th><th>Módulo</th><th>Partida</th><th>Seleção</th><th>Registro</th><th>Código</th></tr></thead><tbody>${h.map(r=>`<tr><td>${r.dataHora||''}</td><td>${r.modulo||''}</td><td>${r.partida||''}</td><td>${r.selecao||''}</td><td>${histDesc(r)}</td><td>${r.codigo||''}</td></tr>`).join('')}</tbody></table>`;
}
function histDesc(r){
  if(r.modulo==='D6') return `${r.tipo||'D6'} ${r.numero||''}: ${r.resultado}`;
  if(r.modulo==='Evento' || r.modulo==='NPC') return `${r.eventoIcone||''} ${r.eventoId||''} — ${r.eventoNome||''}`;
  if(r.modulo==='Pênalti') return `Pênalti ${r.numero}: ${r.conclusao}`;
  if(r.modulo==='Jogador') return `${r.motivo}: ${r.jogador} (${r.posicao})`;
  return r.modulo || '';
}
function exportar(){
  const blob=new Blob([JSON.stringify({historico:getHist(),estado:getState()},null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='copazap-campeonato.json'; a.click();
}
function importar(e){
  const f=e.target.files[0]; if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{ try{ const data=JSON.parse(reader.result); if(data.historico)setHist(data.historico); if(data.estado)setState(data.estado); renderHistorico(); alert('Arquivo importado.'); }catch{ alert('Arquivo inválido.'); } };
  reader.readAsText(f);
}
function limparHistorico(){ if(confirm('Apagar todo o histórico local?')){ localStorage.removeItem(KEY_HIST); renderHistorico(); } }
function gerarSumula(){
  const p=$('sumulaPartida').value.trim();
  const h=getHist().filter(r=>!p || slug(r.partida)===slug(p));
  const texto='🏆 COPAZAP — SÚMULA\n\n'+(p?`Partida: ${p}\n\n`:'')+(h.length?h.map((r,i)=>`${i+1}. [${r.dataHora}] ${r.modulo} — ${r.selecao||''} — ${histDesc(r)}`).join('\n'):'Nenhum registro encontrado.');
  $('sumula').textContent=texto; ultimoTexto.sumula=texto;
}

init();
