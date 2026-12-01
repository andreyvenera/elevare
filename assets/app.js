{
/* ================== CONFIG ================== */
const VERSION = 'v4.0.0';
/* Nome do sistema: troque aqui quando o nome novo estiver definido */
const APP_NOME = 'Elevare';
const CURIOSIDADE = 'Elevare vem do latim elevare, associado a elevar, levantar, erguer ou fazer subir.';
const rodape = () => `<footer class="foot"><b>${APP_NOME}</b> · ${CURIOSIDADE}</footer>`;
const LOGO = 'assets/logo.png';
const marca = () => `<span class="mk"><img src="${LOGO}" alt=""><b>${APP_NOME}</b></span>`;
/* Servidor do Elevare (Apps Script da planilha do Elevare > Implantar > App da Web > URL que termina em /exec) */
const API_URL = 'COLE_AQUI_A_URL_DO_APPS_SCRIPT';
const MODO_TESTE = false;

const MON = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const CUR = { BRL:{s:'R$',n:'Real'}, USD:{s:'US$',n:'Dólar'}, EUR:{s:'€',n:'Euro'}, GBP:{s:'£',n:'Libra'}, CAD:{s:'C$',n:'Dólar canadense'}, AUD:{s:'A$',n:'Dólar australiano'}, CHF:{s:'CHF',n:'Franco suíço'}, JPY:{s:'¥',n:'Iene'}, CNY:{s:'CN¥',n:'Yuan'}, ARS:{s:'AR$',n:'Peso argentino'}, MXN:{s:'MX$',n:'Peso mexicano'}, CLP:{s:'CLP$',n:'Peso chileno'}, BTC:{s:'₿',n:'Bitcoin'} };
const FLAG = { BRL:'\u{1F1E7}\u{1F1F7}', USD:'\u{1F1FA}\u{1F1F8}', EUR:'\u{1F1EA}\u{1F1FA}', GBP:'\u{1F1EC}\u{1F1E7}', CAD:'\u{1F1E8}\u{1F1E6}', AUD:'\u{1F1E6}\u{1F1FA}', CHF:'\u{1F1E8}\u{1F1ED}', JPY:'\u{1F1EF}\u{1F1F5}', CNY:'\u{1F1E8}\u{1F1F3}', ARS:'\u{1F1E6}\u{1F1F7}', MXN:'\u{1F1F2}\u{1F1FD}', CLP:'\u{1F1E8}\u{1F1F1}', BTC:'\u{1FA99}' };
const COLORS = ['coral','purple','teal','yellow','blue','orange','pink'];
const PALS = [ ['grafite','#D4D4D8','Grafite'], ['cobalt','#6E7BE8','Cobalto'], ['jade','#3BB591','Jade'], ['ember','#D9773F','Brasa'], ['nectar','#D9AE2B','Nectar'] ];

const P = d => `<svg class="i" viewBox="0 0 24 24">${d}</svg>`;
const IC = {
  grid: P('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
  home: P('<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/>'),
  clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  refresh: P('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'),
  up: P('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  down: P('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  eq: P('<path d="M5 12h14"/>'),
  close: P('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: P('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  copy: P('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  out: P('<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M16 17l5-5-5-5M21 12H9"/>'),
  wallet: P('<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z"/><circle cx="16" cy="13.5" r="1.2"/>'),
  palette: P('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>'),
  plus: P('<path d="M12 5v14M5 12h14"/>'),
  edit: P('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>'),
  arrow: P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  dollar: P('<path d="M12 2v20M17 6.5c-1-1.5-3-2-5-2-2.5 0-4.5 1.3-4.5 3.5 0 5 9.5 2.5 9.5 7.5 0 2.2-2 3.5-5 3.5-2 0-4-.7-5-2.3"/>'),
  wa: '<svg viewBox="0 0 24 24" class="wa-svg"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'
};

/* ================== ESTADO ================== */
let S = null, TOKEN = '', USUARIO = '';
let RATES = { BRL:1, USD:5.40 };
let FX = { usd:null, pct:0, at:null, live:false };
let TAB = 'geral', VIEW = 'BRL', PAL = 'grafite';
try { TOKEN = localStorage.getItem('el_token') || ''; USUARIO = localStorage.getItem('el_user') || ''; VIEW = localStorage.getItem('sd_view') || 'BRL'; PAL = localStorage.getItem('sd_pal2') || 'grafite'; } catch(e){}
try { const c = JSON.parse(localStorage.getItem('sd_fx') || 'null'); if (c && c.usd){ FX = c; FX.live = false; RATES = Object.assign({ BRL:1 }, c.rates || { USD:c.usd }); } } catch(e){}
document.documentElement.dataset.pal = PAL;

/* ================== UTIL ================== */
const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const uid = p => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
function todayISO(){ const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }
function dCurta(iso){ if (!iso) return ''; const [y,m,d] = iso.split('-'); return d + '/' + MON[+m-1]; }
function dLonga(iso){ if (!iso) return ''; const [y,m,d] = iso.split('-'); return d + '/' + MON[+m-1] + '/' + y; }
function sym(c){ return (CUR[c] || { s:c }).s; }
function decOf(c){ return c === 'BTC' ? 6 : (c === 'JPY' || c === 'CLP') ? 0 : 2; }
function nf(v, d){ return Math.abs(+v || 0).toLocaleString('pt-BR', { minimumFractionDigits:d, maximumFractionDigits:d }); }
function money(v, c){ c = c || 'BRL'; return (+v < 0 ? '−' : '') + sym(c) + ' ' + nf(v, decOf(c)); }
function compact(v, c){
  c = c || 'BRL'; const a = Math.abs(+v || 0), s = (+v < 0 ? '−' : '') + sym(c) + ' ';
  if (a >= 1e6) return s + (a/1e6).toLocaleString('pt-BR', { maximumFractionDigits:2 }) + ' mi';
  if (a >= 1e3) return s + (a/1e3).toLocaleString('pt-BR', { maximumFractionDigits:1 }) + ' mil';
  return s + nf(a, Number.isInteger(Math.round(a * 100) / 100) ? 0 : decOf(c));
}
function bigMoney(v, c){ const t = money(v, c), i = t.lastIndexOf(','); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<span class="c">' + esc(t.slice(i)) + '</span>'; }
function pctTxt(p){ p = Math.abs(p); return (p < 0.005 ? '0' : nf(p, p >= 100 ? 0 : p >= 10 ? 1 : 2)) + '%'; }
function parseNum(s){
  if (typeof s === 'number') return s;
  s = String(s || '').trim().replace('−','-').replace(/[^\d,.\-]/g,'');
  if (s.includes(',')) s = s.replace(/\./g,'').replace(',','.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g,'');
  const n = parseFloat(s); return isNaN(n) ? 0 : n;
}
function fmtIn(v){ return (Math.round((+v || 0) * 100) / 100).toLocaleString('pt-BR', { minimumFractionDigits:2, maximumFractionDigits:2 }); }
function rateOf(c, ov){ if (c === 'BRL') return 1; if (ov && +ov[c]) return +ov[c]; return RATES[c] || 0; }
function conv(v, from, to, ov){
  from = from || 'BRL'; to = to || 'BRL'; if (from === to) return v;
  if (typeof ov === 'number') ov = { USD:ov };
  const a = rateOf(from, ov), b = rateOf(to, ov); return a && b ? v * a / b : 0;
}
function toast(m){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2800); }
function accVar(cor, i){ return 'var(--' + (COLORS.includes(cor) || cor === 'cream' ? cor : COLORS[i % COLORS.length]) + ')'; }
function dl(cur, prev, money_){
  if (prev === null || prev === undefined) return `<span class="dl eq">${IC.eq}início</span>`;
  const d = cur - prev, p = prev ? d / Math.abs(prev) * 100 : 0, k = Math.abs(d) < 0.005 ? 'eq' : d > 0 ? 'up' : 'dn';
  return `<span class="dl ${k}">${k === 'up' ? IC.up : k === 'dn' ? IC.down : IC.eq}${pctTxt(p)}${money_ ? ` <span class="r">${d >= 0 ? '+' : '−'}${esc(compact(Math.abs(d), money_))}</span>` : ''}</span>`;
}

/* ================== SERVIDOR ================== */
let api = function(fn, ...args){
  return fetch(API_URL, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify({ fn, args }) })
    .then(r => r.json())
    .then(j => { if (!j.ok) throw new Error(j.error || 'Erro no servidor'); return j.data; });
};
/* ---------- MODO TESTE: dados de exemplo, nada vai para a planilha ---------- */
const TESTE_DADOS = {
  settings:{ saldoDias:[5,20] },
  contas:[
    { id:'t1', nome:'Chase Bank Tai', moeda:'USD', cor:'blue', saldoConfirmado:529, dataConfirmado:'2026-11-22' },
    { id:'t2', nome:'Saldo em Real Nubank', moeda:'BRL', cor:'purple', saldoConfirmado:101500, dataConfirmado:'2026-11-22' },
    { id:'t3', nome:'Wise Andrey', moeda:'USD', cor:'teal', saldoConfirmado:900, dataConfirmado:'2026-11-22' },
    { id:'t4', nome:'Dólar em casa', moeda:'USD', cor:'pink', saldoConfirmado:320, dataConfirmado:'2026-11-22' },
    { id:'t5', nome:'Wise Tai', moeda:'USD', cor:'orange', saldoConfirmado:3440, dataConfirmado:'2026-11-22' },
    { id:'t6', nome:'Chase Bank Andrey', moeda:'USD', cor:'blue', saldoConfirmado:53, dataConfirmado:'2026-11-22' }],
  imoveis:[
    { id:'m1', nome:'Casa Jarivatuba', tipo:'Casa', cor:'coral', moeda:'BRL', mercado:500000, devedor:249010, investido:990, venda:500000, pagas:1, total:0 },
    { id:'m2', nome:'Terreno RS Lote 01', tipo:'Terreno', cor:'teal', moeda:'BRL', mercado:30000, devedor:0, investido:30000, venda:95000, pagas:1, total:1 },
    { id:'m3', nome:'Terreno RS Lote 02', tipo:'Terreno', cor:'blue', moeda:'BRL', mercado:30000, devedor:0, investido:30000, venda:80000, pagas:1, total:1 }],
  lancamentos:[],
  saldos:[
    { id:'s1', data:'2026-10-02', valores:{ BRL:74200, USD:8232 }, taxas:{ USD:5.34 } },
    { id:'s2', data:'2026-10-20', valores:{ BRL:82163, USD:13275 }, taxas:{ USD:5.0502 } },
    { id:'s3', data:'2026-11-06', valores:{ BRL:90904, USD:10455 }, taxas:{ USD:5.4682 }, contas:{ t1:1210, t2:90904, t3:2400, t4:320, t5:6400, t6:125 } },
    { id:'s4', data:'2026-11-22', valores:{ BRL:101500, USD:5242 }, taxas:{ USD:5.33 }, contas:{ t1:529, t2:101500, t3:900, t4:320, t5:3440, t6:53 } }]
};
if (MODO_TESTE){
  let mem = null;
  try { mem = localStorage.getItem('el_teste'); } catch(e){}
  if (!mem) mem = JSON.stringify(TESTE_DADOS);
  api = (fn, ...args) => new Promise(res => setTimeout(() => {
    if (fn === 'entrarConta' || fn === 'criarConta') return res({ ok:true, token:'teste' });
    if (fn === 'loadData') return res(mem);
    if (fn === 'saveData'){ mem = args[0]; try { localStorage.setItem('el_teste', mem); } catch(e){} return res(true); }
    res(null);
  }, 250));
  if (!FX.usd){ FX = { usd:5.3312, pct:-0.42, at:null, live:false, rates:{ BRL:1, USD:5.3312 } }; RATES = FX.rates; }
}
const isAuth = e => /AUTH/.test(String(e && e.message || e));
function parseData(raw){
  let d = null; try { d = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch(e){}
  d = d && typeof d === 'object' ? d : {};
  ['contas','lancamentos','saldos','imoveis'].forEach(k => { if (!Array.isArray(d[k])) d[k] = []; });
  d.settings = d.settings || {};
  return d;
}
const IMOV = () => (S && S.imoveis) || [];
function setSave(st, txt){ const el = $('#saveState'); if (el){ el.className = 'save ' + st; el.innerHTML = '<i></i>' + esc(txt); } }

/* ================== COTAÇÃO DO DIA ================== */
async function loadFX(manual){
  if (MODO_TESTE){ if (manual) toast('No modo teste a cotação é de exemplo. No GitHub ela vem ao vivo.'); return; }
  document.querySelectorAll('.fxBtn').forEach(b => b.classList.add('spin'));
  const extra = S ? [...new Set(S.contas.map(c => c.moeda).filter(m => m && m !== 'BRL' && m !== 'USD'))] : [];
  const pares = ['USD'].concat(extra).map(k => k + '-BRL').join(',');
  let ok = false; const rates = { BRL:1 };
  try {
    const d = await (await fetch('https://economia.awesomeapi.com.br/json/last/' + pares, { cache:'no-store' })).json();
    Object.keys(d).forEach(k => { const x = d[k]; rates[x.code] = +x.bid; if (x.code === 'USD') FX.pct = +x.pctChange || 0; });
    ok = !!rates.USD;
  } catch(e){}
  if (!ok){
    try {
      const d = await (await fetch('https://open.er-api.com/v6/latest/USD')).json();
      if (d.rates && d.rates.BRL){ rates.USD = +d.rates.BRL; FX.pct = 0; extra.forEach(k => { if (d.rates[k]) rates[k] = d.rates.BRL / d.rates[k]; }); ok = true; }
    } catch(e){}
  }
  if (ok){
    RATES = rates; FX.usd = rates.USD; FX.rates = rates; FX.at = new Date().toISOString(); FX.live = true;
    try { localStorage.setItem('sd_fx', JSON.stringify(FX)); } catch(e){}
    if (manual) toast('Cotação atualizada: US$ 1 = R$ ' + nf(FX.usd, 4));
  } else if (manual) toast('Não consegui buscar a cotação agora');
  if (S) render(); else document.querySelectorAll('.fxBtn').forEach(b => b.classList.remove('spin'));
}

/* ================== CÁLCULOS ================== */
function contaSaldo(c){
  const ls = S.lancamentos.filter(l => l.contaId === c.id);
  if (c.dataConfirmado) return (+c.saldoConfirmado || 0) + ls.filter(l => l.data > c.dataConfirmado).reduce((a,l) => a + (+l.valor || 0), 0);
  return (+c.saldoInicial || 0) + ls.reduce((a,l) => a + (+l.valor || 0), 0);
}
function porMoeda(){ const t = {}; S.contas.forEach(c => { const m = c.moeda || 'BRL'; t[m] = (t[m] || 0) + contaSaldo(c); }); return t; }
function somaEm(valores, cur, ov){ return Object.keys(valores || {}).reduce((a,m) => a + conv(+valores[m] || 0, m, cur, ov), 0); }
function ultimaAtualizacao(){ return S.contas.map(c => c.dataConfirmado || '').sort().pop() || ''; }
function historico(){ return (S.saldos || []).filter(x => x.valores && Object.keys(x.valores).length).slice().sort((a,b) => a.data < b.data ? -1 : 1); }
function painel(){
  const vals = porMoeda(), ult = ultimaAtualizacao(), h = historico();
  const ant = h.filter(x => !ult || x.data < ult), prev = ant[ant.length - 1] || null;
  const serie = ant.map(x => ({ data:x.data, v: somaEm(x.valores, VIEW, x.taxas), tx: x.taxas && x.taxas.USD }));
  serie.push({ data: ult || todayISO(), v: somaEm(vals, VIEW), atual:true });
  return { vals, ult, prev, serie, total: somaEm(vals, VIEW), prevTotal: prev ? somaEm(prev.valores, VIEW, prev.taxas) : null };
}
const MES_N = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
/* Resultado de cada mês: último total do mês menos o último total do mês anterior (no 1º mês, compara com o 1º registro dele) */
function resultadosMes(){
  const h = historico(), ult = ultimaAtualizacao(), vals = porMoeda();
  const pts = h.filter(x => !ult || x.data < ult).map(x => ({ data:x.data, brl: somaEm(x.valores, 'BRL', x.taxas), usd: somaEm(x.valores, 'USD', x.taxas) }));
  pts.push({ data: ult || todayISO(), brl: somaEm(vals, 'BRL'), usd: somaEm(vals, 'USD'), atual:true });
  const meses = [...new Set(pts.map(p => p.data.slice(0, 7)))];
  return meses.map((mk, i) => {
    const doMes = pts.filter(p => p.data.slice(0, 7) === mk), fim = doMes[doMes.length - 1];
    const antes = pts.filter(p => p.data.slice(0, 7) < mk), base = antes.length ? antes[antes.length - 1] : (doMes.length > 1 ? doMes[0] : null);
    return { mk, nome: MES_N[+mk.slice(5) - 1], ano: mk.slice(0, 4), fim, base, brl: base ? fim.brl - base.brl : null, usd: base ? fim.usd - base.usd : null, atual: !!fim.atual };
  });
}
function proxima(){
  const dias = (S.settings.saldoDias && S.settings.saldoDias.length ? S.settings.saldoDias : [5, 20]).map(Number).sort((a,b) => a-b);
  const t = new Date(); t.setHours(0,0,0,0);
  for (let k = 0; k < 3; k++){ for (const d of dias){ const x = new Date(t.getFullYear(), t.getMonth() + k, d); if (x >= t) return x; } }
  return null;
}
function calcImovel(im){
  const mercado = +im.mercado || 0, devedor = +im.devedor || 0, investido = +im.investido || 0, venda = +im.venda || 0;
  const liquido = mercado - devedor, lucro = venda ? venda - mercado : 0, total = +im.total || 0;
  return { investido, saldoDev: devedor, liquido, lucro, retPct: liquido > 0 ? lucro / liquido * 100 : 0,
    parcelasPagas: +im.pagas || 0, pctParcelas: total ? Math.min(100, (+im.pagas || 0) / total * 100) : null };
}
function imoTotais(){
  let liq = 0, inv = 0, luc = 0;
  const ks = IMOV().map(im => { const k = calcImovel(im), m = im.moeda || 'BRL'; liq += conv(k.liquido, m, 'BRL'); inv += conv(k.investido, m, 'BRL'); luc += conv(k.lucro, m, 'BRL'); return k; });
  return { ks, liq, inv, luc };
}

/* ================== LOGIN ================== */
function showLogin(msg){
  $('#app').innerHTML = `<div class="login"><div class="card lbox">
    ${marca()}
    <h1>${APP_NOME}</h1>
    <p>${MODO_TESTE ? 'Modo teste: qualquer usuário e PIN de 4 números entram' : 'Entre com seu usuário e PIN. No primeiro acesso, use Criar conta.'}</p>
    <input id="lUser" placeholder="usuário" autocomplete="username" autocapitalize="none" value="${esc(USUARIO)}">
    <input id="lPin" type="password" inputmode="numeric" maxlength="8" placeholder="PIN" autocomplete="current-password" onkeydown="if(event.key==='Enter')entrar()">
    <input id="lPin2" class="hidden" type="password" inputmode="numeric" maxlength="8" placeholder="repita o PIN" autocomplete="new-password" onkeydown="if(event.key==='Enter')entrar()">
    <button class="btn ac" id="lBtn" onclick="entrar()">Entrar</button>
    <button class="link" id="lTroca" style="margin-top:14px" onclick="trocaModo()">Criar conta</button>
    <div class="lmsg" id="lMsg">${esc(msg || '')}</div>
  </div>${rodape()}</div>`;
  setTimeout(() => { const i = USUARIO ? $('#lPin') : $('#lUser'); if (i) i.focus(); }, 50);
}
let NOVA = false;
function trocaModo(){
  NOVA = !NOVA;
  $('#lPin2').classList.toggle('hidden', !NOVA);
  $('#lBtn').textContent = NOVA ? 'Criar conta' : 'Entrar';
  $('#lTroca').textContent = NOVA ? 'Já tenho conta' : 'Criar conta';
  $('#lMsg').textContent = NOVA ? 'Só a primeira conta pode ser criada. Depois o cadastro fecha.' : '';
}
function entrar(){
  const u = ($('#lUser').value || '').trim().toLowerCase(), pin = ($('#lPin').value || '').trim(), b = $('#lBtn'), m = $('#lMsg');
  if (!/^[a-z0-9._-]{3,20}$/.test(u)){ m.textContent = 'Usuário com 3 a 20 letras ou números, sem espaço'; return; }
  if (!/^\d{4,8}$/.test(pin)){ m.textContent = 'O PIN precisa ter de 4 a 8 números'; return; }
  if (NOVA && pin !== ($('#lPin2').value || '').trim()){ m.textContent = 'Os dois PINs não são iguais'; return; }
  const lbl = NOVA ? 'Criar conta' : 'Entrar';
  b.disabled = true; b.textContent = NOVA ? 'Criando' : 'Entrando'; m.textContent = '';
  api(NOVA ? 'criarConta' : 'entrarConta', u, pin).then(r => {
    if (r && r.ok){
      TOKEN = r.token; USUARIO = u;
      try { localStorage.setItem('el_token', TOKEN); localStorage.setItem('el_user', u); } catch(e){}
      return carregar();
    }
    b.disabled = false; b.textContent = lbl; $('#lPin').value = ''; $('#lPin2').value = '';
    m.textContent = r && r.bloqueado ? 'Muitas tentativas. Espere 10 minutos.' : r && r.erro ? 'Servidor respondeu ' + r.erro : 'Usuário ou PIN incorretos para "' + u + '"';
  }).catch(e => { b.disabled = false; b.textContent = lbl; m.textContent = 'Não consegui falar com o servidor (' + (e && e.message || e) + ')' + (location.protocol === 'file:' ? '. Aberto como arquivo local.' : ''); });
}
function sair(){ try { localStorage.removeItem('el_token'); } catch(e){} TOKEN = ''; S = null; showLogin(); }

/* ================== CARREGAR ================== */
function carregar(){
  if (!MODO_TESTE && /COLE_AQUI/.test(API_URL)){
    $('#app').innerHTML = `<div class="login"><div class="card lbox">${marca()}<h1>Falta um passo</h1>
      <p>Cole o endereço do Apps Script na linha API_URL do index.html. É a URL do App da Web, que termina em /exec.</p></div></div>`;
    return;
  }
  if (!TOKEN) return showLogin();
  if (!S) $('#app').innerHTML = '<div class="loading">Carregando seus saldos</div>';
  return api('loadData', TOKEN).then(raw => {
    S = parseData(raw); render(); loadFX();
    if (S.aviso && !S.contas.length) toast('A cópia do Gestão de Capital não funcionou (' + S.aviso + '). Cadastre as wallets pelo +.');
  })
    .catch(e => isAuth(e) ? showLogin('Sua sessão expirou. Entre de novo.') : showLoadErr(e));
}
function showLoadErr(e){
  $('#app').innerHTML = `<div class="login"><div class="card lbox">${marca()}<h1>Sem conexão</h1>
    <p>Não consegui falar com a planilha. Seus dados estão seguros, nada foi alterado.</p>
    <button class="btn ac" onclick="carregar()">${IC.refresh}Tentar de novo</button>
    <div class="lmsg" style="font-family:monospace">${esc(e && e.message || e)}</div></div></div>`;
}

/* ================== RENDER ================== */
const TITLES = { geral:'Visão geral', imoveis:'Patrimônio imobiliário', historico:'Histórico' };
function render(){
  if (!S) return;
  const prox = proxima(), ult = ultimaAtualizacao();
  const falta = prox ? Math.round((prox - new Date(new Date().toDateString())) / 864e5) : null;
  const nav = (k, ic, t) => `<button class="nav ${TAB === k ? 'on' : ''}" onclick="setTab('${k}')">${ic}${t}</button>`;
  $('#app').innerHTML = `<div class="app">
    <aside class="side">
      ${marca()}
      <div class="grp">Menu</div>
      ${nav('geral', IC.grid, 'Visão geral')}
      ${nav('imoveis', IC.home, 'Imóveis')}
      ${nav('historico', IC.clock, 'Histórico')}
      <div class="grp">Wallets<button class="addw" onclick="openEditWallet()" title="Nova wallet">${IC.plus}</button></div>
      ${walletsMenu()}
      <div class="next">
        <small>Próxima atualização</small>
        <b>${prox ? pad(prox.getDate()) + ' ' + MON[prox.getMonth()] : 'dia 5 ou 20'}</b>
        <p>${falta === 0 ? 'É hoje. Confira os bancos.' : falta === 1 ? 'Amanhã' : falta ? 'Faltam ' + falta + ' dias' : ''}${ult ? ' · última ' + dCurta(ult) : ''}</p>
        <button class="btn soft" onclick="openAtualizar()">Atualizar agora</button>
      </div>
      <div class="me"><span class="av">${esc((USUARIO || 'a').slice(0,1))}</span>
        <div class="who">${esc(USUARIO || 'você')}<span class="save" id="saveState"><i></i>${MODO_TESTE ? 'Modo teste' : 'Sincronizado'}</span></div>
        <button class="ibtn" onclick="nextPal()" title="Trocar paleta (${PALS.find(x => x[0] === PAL)[2]})">${IC.palette}</button>
        <button class="ibtn" onclick="sair()" title="Sair">${IC.out}</button></div>
    </aside>
    <main class="main">
      <div class="mtop">${marca()}<div style="display:flex;gap:4px"><button class="ibtn" onclick="nextPal()">${IC.palette}</button><button class="ibtn" onclick="sair()">${IC.out}</button></div></div>
      <div class="head">
        <div><div class="crumb">${IC.home}<span>›</span>${APP_NOME}<span>›</span><b>${TITLES[TAB]}</b></div><h1>${TITLES[TAB]}</h1>${ult ? `<div class="mut" style="font-size:12px;margin-top:2px">Última atualização em ${dLonga(ult)}</div>` : ''}</div>
        <div class="head-r">
          ${MODO_TESTE ? `<span class="tchip">Modo teste<button onclick="resetTeste()">Recomeçar</button></span>` : ''}
          <div class="fx" title="Cotação comercial do dólar"><span>US$ 1 =</span><b class="num">R$ ${FX.usd ? nf(FX.usd, 4) : '...'}</b>
            ${FX.usd ? `<span class="${FX.pct > 0 ? 'pos' : FX.pct < 0 ? 'neg' : ''}">${FX.pct > 0 ? '+' : FX.pct < 0 ? '−' : ''}${nf(FX.pct, 2)}%</span>` : ''}
            <button class="ibtn fxBtn" onclick="loadFX(true)" title="Buscar cotação agora">${IC.refresh}</button></div>
          <button class="btn w" onclick="openWA()">${IC.wa}WhatsApp</button>
          <button class="btn ac" onclick="openAtualizar()">${IC.refresh}Atualizar saldos</button>
        </div>
      </div>
      <div class="mwal">${S.contas.map((c, i) => ({ c, i })).sort((a, b) => (a.c.moeda === 'BRL' ? 0 : 1) - (b.c.moeda === 'BRL' ? 0 : 1)).map(x => walItem(x.c, x.i)).join('')}</div>
      ${TAB === 'geral' ? vGeral() : TAB === 'imoveis' ? vImoveis() : vHistorico()}
      ${rodape()}
    </main>
    <nav class="mnav">
      <button class="${TAB === 'geral' ? 'on' : ''}" onclick="setTab('geral')">${IC.grid}Geral</button>
      <button class="${TAB === 'imoveis' ? 'on' : ''}" onclick="setTab('imoveis')">${IC.home}Imóveis</button>
      <button class="${TAB === 'historico' ? 'on' : ''}" onclick="setTab('historico')">${IC.clock}Histórico</button>
    </nav>
  </div>`;
}
function setTab(t){ TAB = t; render(); window.scrollTo({ top:0 }); }
function setView(c){ VIEW = c; try { localStorage.setItem('sd_view', c); } catch(e){} render(); }
function nextPal(){ const i = PALS.findIndex(x => x[0] === PAL); setPal(PALS[(i + 1) % PALS.length][0]); toast('Paleta ' + PALS[(i + 1) % PALS.length][2]); }
/* cores da carteira: o cartão da frente é a cor da conta, o fundo segue o banco */
function walCores(c){
  const n = (c.nome || '').toLowerCase();
  if (/nubank|\bnu\b/.test(n)) return { body:'#1E0B2E', k2:'#8A05BE' };
  if (/wise/.test(n)) return { body:'#13230F', k2:'#3F7D2E' };
  if (/chase/.test(n)) return { body:'#0A1633', k2:'#1A5FA8' };
  if (/casa|cash|esp[eé]cie|dinheiro/.test(n)) return { body:'#2B1A0F', k2:'#2F6FB3' };
  return { body:'color-mix(in srgb,var(--acc) 16%,#0E0E10)', k2:'color-mix(in srgb,var(--acc) 55%,#000)' };
}
function walletSVG(c, k){
  k = k || walCores(c);
  return `<svg class="wsv" viewBox="0 0 40 40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="10" style="fill:${k.body}"/>
    <rect x="1.5" y="1.5" width="37" height="37" rx="9.5" fill="none" stroke="rgba(255,255,255,.07)" stroke-width=".6"/>
    <rect x="7.5" y="5" width="25" height="11" rx="2.4" style="fill:var(--acc)"/>
    <rect x="7.5" y="9" width="25" height="11" rx="2.4" style="fill:${k.k2}"/>
    <path d="M5 18Q5 15.4 7.4 15.4H9.6Q10.8 13.4 13.2 13.4H26.8Q29.2 13.4 30.4 15.4H32.6Q35 15.4 35 18V33Q35 35.2 32.8 35.2H7.2Q5 35.2 5 33Z" style="fill:${k.body}"/>
    <path d="M5 18Q5 15.4 7.4 15.4H9.6Q10.8 13.4 13.2 13.4H26.8Q29.2 13.4 30.4 15.4H32.6Q35 15.4 35 18V33Q35 35.2 32.8 35.2H7.2Q5 35.2 5 33Z" fill="rgba(255,255,255,.045)"/>
    <rect x="7.4" y="17.6" width="25.2" height="15.4" rx="2.6" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".45" stroke-dasharray="1 1"/>
    <circle cx="18.6" cy="15.3" r=".45" fill="rgba(255,255,255,.35)"/><circle cx="20" cy="15.3" r=".45" fill="rgba(255,255,255,.6)"/><circle cx="21.4" cy="15.3" r=".45" fill="rgba(255,255,255,.35)"/>
  </svg>`;
}
function walItem(c, i){
  const m = c.moeda || 'BRL', ult = ultimaAtualizacao(), velho = !c.dataConfirmado || (ult && c.dataConfirmado < ult);
  return `<button class="wal" style="--acc:${accVar(c.cor, i)}" onclick="openWallet('${c.id}')" title="${esc(c.nome)}">
    ${walletSVG(c)}<span class="n"><b>${esc(c.nome)}</b><small class="num">${esc(money(contaSaldo(c), m))}</small></span> <span class="wd ${velho ? 'st' : ''}" title="${c.dataConfirmado ? 'Atualizada em ' + dLonga(c.dataConfirmado) : 'Nunca atualizada'}">${c.dataConfirmado ? dCurta(c.dataConfirmado) : 'nunca'}</span></button>`;
}
function walletsMenu(){
  const t = porMoeda(), ms = [...new Set(S.contas.map(c => c.moeda || 'BRL'))].sort((a,b) => a === 'BRL' ? -1 : b === 'BRL' ? 1 : a === 'USD' ? -1 : 1);
  return ms.map(m => `<div class="wg"><span>${m === 'BRL' ? 'Real' : m === 'USD' ? 'Dólar' : esc((CUR[m] || {}).n || m)}</span><b class="num">${esc(compact(t[m] || 0, m))}</b></div>` +
    S.contas.map((c, i) => ({ c, i })).filter(x => (x.c.moeda || 'BRL') === m).map(x => walItem(x.c, x.i)).join('')).join('') || `<button class="nav" onclick="openEditWallet()">${IC.plus}Adicionar wallet</button>`;
}
function setPal(p){ PAL = p; document.documentElement.dataset.pal = p; try { localStorage.setItem('sd_pal2', p); } catch(e){} render(); }
function resetTeste(){ try { localStorage.removeItem('el_teste'); } catch(e){} location.reload(); }

/* ---------- Visão geral ---------- */
let PAINEL = null;
function vGeral(){
  const D = PAINEL = painel(), I = imoTotais();
  const brl = D.vals.BRL || 0, usd = D.vals.USD || 0, outras = Object.keys(D.vals).filter(m => m !== 'BRL' && m !== 'USD');
  const somBRL = somaEm(D.vals, 'BRL'), somUSD = somaEm(D.vals, 'USD');
  const prevBRL = D.prev ? somaEm(D.prev.valores, 'BRL', D.prev.taxas) : null;
  const pU = somBRL ? conv(usd, 'USD', 'BRL') / somBRL * 100 : 0, pR = somBRL ? brl / somBRL * 100 : 0;
  return `<div class="ov">
    <div class="sum">
      <div class="card s"><small><span class="tag g">US$</span>Total em dólar</small><span class="v num">${bigMoney(usd, 'USD')}</span>
        <div class="share"><i style="width:${pU.toFixed(1)}%"></i></div>
        <em class="num">≈ ${esc(money(conv(usd, 'USD', 'BRL'), 'BRL'))} · ${nf(pU, 0)}% ${D.prev ? dl(usd, +D.prev.valores.USD || 0) : ''}</em></div>
      <div class="card s"><small><span class="tag b">R$</span>Total em real</small><span class="v num">${bigMoney(brl, 'BRL')}</span>
        <div class="share"><i style="width:${pR.toFixed(1)}%"></i></div>
        <em class="num">≈ ${esc(money(conv(brl, 'BRL', 'USD'), 'USD'))} · ${nf(pR, 0)}%${outras.length ? ' · + ' + outras.map(m => esc(money(D.vals[m], m))).join(', ') : ''} ${D.prev ? dl(brl, +D.prev.valores.BRL || 0) : ''}</em></div>
      <div class="card s hi"><small><span class="tag p">R$ + US$</span>Os dois somados</small><span class="v num">${bigMoney(somBRL, 'BRL')}</span><em class="num">${esc(money(somUSD, 'USD'))} ${dl(somBRL, prevBRL)}</em></div>
      ${resCard()}
    </div>

    <div class="c-wl">
      ${['BRL','USD'].map(m => { const k = m === 'BRL' ? { body:'#1A1024', k2:'#6D28D9' } : { body:'#0B1530', k2:'#1D4ED8' };
        const cs = S.contas.map((c, i) => ({ c, i })).filter(x => (x.c.moeda || 'BRL') === m), v = D.vals[m] || 0, o = m === 'BRL' ? 'USD' : 'BRL';
        const pc = somBRL ? conv(v, m, 'BRL') / somBRL * 100 : 0;
        return `<div class="card gw" style="--acc:${m === 'BRL' ? '#C4B5FD' : '#86EFAC'}">
          <div class="bigw" onclick="openAtualizar()" title="Atualizar saldos">${walletSVG(null, k)}<div class="bt"><small>${m === 'BRL' ? 'Saldo em real' : 'Saldo em dólar'}</small><b class="num">${bigMoney(v, m)}</b></div></div>
          <div class="gi">
            <span class="ct">Wallet ${m === 'BRL' ? 'Real' : 'Dólar'}</span>
            <span class="gv num">${bigMoney(v, m)}</span>
            <span class="mut num" style="font-size:12px">≈ ${esc(money(conv(v, m, o), o))} · ${nf(pc, 0)}% do total</span>
            <div class="share"><i style="width:${pc.toFixed(1)}%"></i></div>
            <div class="gl">${cs.map(({ c, i }) => `<button class="gc" style="--acc:${accVar(c.cor, i)}" onclick="openWallet('${c.id}')"><span class="dot"></span>${esc(c.nome)}<b class="num">${esc(compact(contaSaldo(c), m))}</b></button>`).join('') || '<span class="mut">Nenhuma conta</span>'}</div>
          </div>
        </div>`; }).join('')}
    </div>

    ${barras(D)}
  </div>`;
}

function resCard(){
  const rs = resultadosMes(), r = rs[rs.length - 1];
  if (!r || r.brl === null) return `<div class="card s"><small><span class="tag o">Mês</span>Resultado do mês</small><span class="v mut" style="font-size:18px">Aguardando</span><em>Aparece depois da segunda atualização</em></div>`;
  const g = r.brl >= 0, ref = r.base ? (r.base.data.slice(0, 7) < r.mk ? 'desde ' + dCurta(r.base.data) : 'desde ' + dCurta(r.base.data)) : '';
  return `<div class="card s res ${g ? 'ganho' : 'perda'}" onclick="setTab('historico')" style="cursor:pointer" title="Ver todos os meses">
    <small><span class="tag o">Mês</span><span style="text-transform:capitalize">${r.nome}</span><span class="res-l">${g ? 'Ganhou' : 'Perdeu'}</span></small>
    <span class="v num ${g ? 'pos' : 'neg'}">${g ? '+' : '−'}${esc(money(Math.abs(r.brl), 'BRL'))}</span>
    <em class="num">${g ? '+' : '−'}${esc(money(Math.abs(r.usd), 'USD'))} · ${ref}</em></div>`;
}

/* ---------- Gráfico de barras: uma barra por atualização ---------- */
function barras(D){
  const s = D.serie.slice(-12), max = Math.max(...s.map(p => p.v), 1);
  return `<div class="card c-bars">
    <div class="bl">
      <div class="ch"><span class="ct">Evolução das contas</span>
        <div class="seg"><button class="${VIEW === 'BRL' ? 'on' : ''}" onclick="setView('BRL')">R$</button><button class="${VIEW === 'USD' ? 'on' : ''}" onclick="setView('USD')">US$</button></div></div>
      <span class="v num">${bigMoney(D.total, VIEW)}</span>
      <span style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${dl(D.total, D.prevTotal, VIEW)}<span class="mut" style="font-size:11px">${D.prev ? 'desde ' + dCurta(D.prev.data) : ''}</span></span>
    </div>
    <div class="bars">${s.map((p, i) => {
      const d = i ? p.v - s[i-1].v : null;
      return `<div class="bar ${p.atual ? 'now' : ''}" title="${p.atual ? 'Agora, dólar de hoje' : dLonga(p.data) + (p.tx ? ' · US$ 1 = R$ ' + nf(p.tx, 2) : '')}: ${esc(money(p.v, VIEW))}">
        <span class="bv num">${esc(compact(p.v, VIEW).replace(sym(VIEW) + ' ', ''))}</span>
        <span class="bd num ${d === null ? 'mut' : d >= 0 ? 'pos' : 'neg'}">${d === null ? 'início' : (d >= 0 ? '+' : '−') + esc(compact(Math.abs(d), VIEW).replace(sym(VIEW) + ' ', ''))}</span>
        <div class="bt"><i style="height:${(p.v / max * 100).toFixed(1)}%"></i></div>
        <span class="dt">${p.atual ? 'agora' : dCurta(p.data)}</span></div>`; }).join('')}</div>
  </div>`;
}

/* ---------- Imóveis ---------- */
function vImoveis(){
  const I = imoTotais(), contas = somaEm(porMoeda(), 'BRL');
  return `<div class="pane">
    <div class="kpis">
      <div class="card s hi"><small>Patrimônio imobiliário líquido</small><span class="v num">${esc(compact(I.liq, 'BRL'))}</span><em class="num">${esc(compact(conv(I.liq, 'BRL', 'USD'), 'USD'))}</em></div>
      <div class="card s"><small>Investido</small><span class="v num">${esc(compact(I.inv, 'BRL'))}</span><em>${IMOV().length} imóveis</em></div>
      <div class="card s"><small>Retorno projetado</small><span class="v num ${I.luc < 0 ? 'neg' : 'pos'}">${I.luc >= 0 ? '+' : ''}${esc(compact(I.luc, 'BRL'))}</span><em>na venda</em></div>
      <div class="card s"><small>Venda estimada</small><span class="v num">${esc(compact(I.liq + I.luc, 'BRL'))}</span><em>líquido + retorno</em></div>
      <div class="card s"><small>Patrimônio total</small><span class="v num">${esc(compact(I.liq + contas, 'BRL'))}</span><em>imóveis + contas</em></div>
    </div>
    ${IMOV().length ? `<div class="g-im">${IMOV().map((im, i) => { const k = I.ks[i], m = im.moeda || 'BRL';
      return `<div class="card im" style="--acc:${accVar(im.cor, i)};cursor:pointer" onclick="openEditImovel('${esc(im.id)}')" title="Editar ou registrar parcela">
        ${im.foto ? `<div class="ph" style="background-image:url('${esc(im.foto)}')"></div>` : ''}
        <div class="bd">
          <span class="tp"><span class="dot"></span>${esc(im.tipo || 'Imóvel')}</span>
          <h4>${esc(im.nome)}</h4>
          <span class="lv num">${esc(compact(k.liquido, m))}</span>
          ${k.saldoDev > 0 ? `<div class="kv"><span>Saldo devedor</span><b class="num neg">${esc(money(k.saldoDev, m))}</b></div>` : ''}
          <div class="kv"><span>Investido</span><b class="num">${esc(money(k.investido, m))}</b></div>
          <div class="kv"><span>Retorno ${nf(k.retPct, 0)}%</span><b class="num ${k.lucro < 0 ? 'neg' : 'pos'}">${k.lucro >= 0 ? '+' : ''}${esc(money(k.lucro, m))}</b></div>
          ${k.pctParcelas !== null ? `<div class="kv"><span>Parcelas</span><b>${k.parcelasPagas} de ${esc(im.total)}</b></div><div class="pb" style="height:4px"><i style="width:${k.pctParcelas}%"></i></div>`
            : `<div class="kv"><span>Parcelas pagas</span><b>${k.parcelasPagas}</b></div>`}
        </div></div>`; }).join('')}</div>` : '<div class="card empty">Nenhum imóvel ainda.</div>'}
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <div class="note">Clique num imóvel para atualizar os valores ou registrar uma parcela paga.</div>
      <button class="btn ac" onclick="openEditImovel()">${IC.plus}Novo imóvel</button></div>
  </div>`;
}

/* ---------- Histórico ---------- */
function vHistorico(){
  const h = historico().slice().reverse();
  if (!h.length) return '<div class="pane"><div class="card empty">As atualizações que você salvar aparecem aqui.</div></div>';
  const rs = resultadosMes().slice().reverse();
  return `<div class="pane">
    <div class="sec2">Resultado por mês</div>
    <div class="meses">${rs.map(r => { const g = r.brl === null ? null : r.brl >= 0;
      return `<div class="card mes ${g === null ? '' : g ? 'ganho' : 'perda'}"><small>${r.nome} ${r.ano}${r.atual ? ' · até agora' : ''}</small>
        <b class="num ${g === null ? 'mut' : g ? 'pos' : 'neg'}">${g === null ? 'início' : (g ? '+' : '−') + esc(compact(Math.abs(r.brl), 'BRL'))}</b>
        <em class="num">${g === null ? 'primeiro registro' : (g ? 'Ganhou ' : 'Perdeu ') + esc(compact(Math.abs(r.usd), 'USD')) + ' · desde ' + dCurta(r.base.data)}</em></div>`; }).join('')}</div>
    <div class="sec2">Todas as atualizações</div>
    <div class="card" style="overflow:auto">
    <table class="tbl"><thead><tr><th>Data</th><th>Real</th><th>Dólar</th><th class="hm">Cotação</th><th>Total R$</th><th class="hm">Total US$</th><th>Variação</th></tr></thead><tbody>
    ${h.map((x, i) => {
      const tb = somaEm(x.valores, 'BRL', x.taxas), tu = somaEm(x.valores, 'USD', x.taxas), ant = h[i+1] ? somaEm(h[i+1].valores, 'BRL', h[i+1].taxas) : null, d = ant === null ? null : tb - ant;
      const tx = x.taxas && +x.taxas.USD ? +x.taxas.USD : null;
      return `<tr><td><b>${dLonga(x.data)}</b></td>
        <td class="num">${esc(money(+x.valores.BRL || 0, 'BRL'))}</td><td class="num">${esc(money(+x.valores.USD || 0, 'USD'))}</td>
        <td class="num hm">${tx ? 'R$ ' + nf(tx, 4) : '<span class="mut">hoje</span>'}</td>
        <td class="num"><b>${esc(money(tb, 'BRL'))}</b></td><td class="num hm">${esc(money(tu, 'USD'))}</td>
        <td class="num ${d === null ? 'mut' : d >= 0 ? 'pos' : 'neg'}">${d === null ? 'início' : (d >= 0 ? '+' : '−') + esc(compact(Math.abs(d), 'BRL'))}</td></tr>`;
    }).join('')}</tbody></table></div>
    <div class="note">Cada linha usa o dólar do dia em que foi salva. Para mandar o resumo no grupo, use o botão WhatsApp.</div></div>`;
}

/* ================== MODAL ================== */
function openModal(h){ $('#mbox').innerHTML = h; $('#modal').classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
function closeModal(){ $('#modal').classList.add('hidden'); document.body.style.overflow = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- Detalhe de uma carteira ---------- */
function openWallet(id){
  const i = S.contas.findIndex(c => c.id === id), c = S.contas[i]; if (!c) return;
  const m = c.moeda || 'BRL', o = m === 'BRL' ? 'USD' : 'BRL', v = contaSaldo(c), tot = somaEm(porMoeda(), 'BRL');
  const depois = (S.lancamentos || []).filter(l => l.contaId === c.id && c.dataConfirmado && l.data > c.dataConfirmado);
  openModal(`
    <div class="mhead"><div><small>Wallet · ${esc(m)}</small><h3>${esc(c.nome)}</h3></div><button class="ibtn" onclick="closeModal()">${IC.close}</button></div>
    <div class="mbody">
      <div class="wm" style="--acc:${accVar(c.cor, i)}">
        <div class="bigw">${walletSVG(c)}<div class="bt"><small>Saldo total</small><b class="num">${bigMoney(v, m)}</b></div></div>
        <div><div class="mut" style="font-size:12px">Convertido pelo dólar de hoje</div>
          <div class="num" style="font-size:22px;font-weight:600;letter-spacing:-.03em;margin-top:2px">≈ ${esc(money(conv(v, m, o), o))}</div></div>
      </div>
      <div class="wm-t">
        <div><small>Conferido em</small><b>${c.dataConfirmado ? dLonga(c.dataConfirmado) : 'nunca'}</b></div>
        <div><small>Parte do total</small><b class="num">${nf(tot ? conv(v, m, 'BRL') / tot * 100 : 0, 1)}%</b></div>
        <div><small>Lançamentos depois</small><b class="num">${depois.length ? depois.length + ' · ' + esc(compact(depois.reduce((a,l) => a + (+l.valor || 0), 0), m)) : 'nenhum'}</b></div>
      </div>
      ${histCarteira(c, m)}
      <label style="margin-top:14px">Atualizar só esta carteira</label>
      <div class="wm-f">
        <input id="wm_data" type="date" value="${todayISO()}" max="${todayISO()}">
        <div class="as-in"><span>${esc(sym(m))}</span><input id="as_${c.id}" data-m="${esc(m)}" inputmode="decimal" value="${fmtIn(v)}" onfocus="this.select()" onkeydown="if(event.key==='Enter')salvarSaldos('${c.id}')"></div>
      </div>
      <div class="hint">As outras carteiras continuam com o último valor conferido. O registro do dia entra no histórico com o total de todas.</div>
    </div>
    <div class="mfoot"><button class="btn ghost" style="margin-right:auto" onclick="openEditWallet('${c.id}')">${IC.edit}Editar</button><button class="btn ghost" onclick="closeModal();openAtualizar()">Atualizar todas</button><button class="btn ac" id="asBtn" onclick="salvarSaldos('${c.id}')">${IC.check}Salvar</button></div>`);
  setTimeout(() => { const el = $('#as_' + c.id); if (el){ el.focus(); el.select(); } }, 80);
}

const MOEDAS_W = ['BRL','USD','EUR','GBP','CAD','AUD','CHF'];
const TIPOS_I = ['Casa','Apartamento','Studio','Terreno','Sala','Outro'];
function campoValor(id, label, v, m, dica){
  return `<div class="fgrp"><label>${label}</label><div class="as-in" style="width:100%"><span>${esc(sym(m))}</span><input id="${id}" inputmode="decimal" value="${fmtIn(v)}" onfocus="this.select()"></div>${dica ? `<div class="hint" style="margin-top:4px">${dica}</div>` : ''}</div>`;
}
function openEditImovel(id){
  const i = id ? S.imoveis.findIndex(x => x.id === id) : -1, im = i >= 0 ? S.imoveis[i] : null, m = im ? im.moeda || 'BRL' : 'BRL';
  const tipo = im ? im.tipo || 'Outro' : 'Apartamento', cor = im ? im.cor || COLORS[i % COLORS.length] : COLORS[S.imoveis.length % COLORS.length];
  openModal(`
    <div class="mhead"><div><small>${im ? 'Imóvel' : 'Novo imóvel'}</small><h3>${im ? esc(im.nome) : 'Adicionar imóvel'}</h3></div><button class="ibtn" onclick="closeModal()">${IC.close}</button></div>
    <div class="mbody">
      ${im ? `<div class="wm-f" style="grid-template-columns:1fr auto;margin-bottom:16px;align-items:end">
        <div><label>Registrar parcela paga</label><div class="as-in" style="width:100%"><span>${esc(sym(m))}</span><input id="ei_parc" inputmode="decimal" value="0,00" onfocus="this.select()"></div></div>
        <button class="btn soft" id="eiParcBtn" onclick="registrarParcela('${esc(im.id)}')">${IC.check}Registrar</button>
        <div class="hint" style="grid-column:1/-1;margin-top:0">Abate do saldo devedor, soma no investido e conta mais uma parcela.</div></div>` : ''}
      <div class="fgrp"><label>Nome</label><input id="ei_nome" maxlength="50" placeholder="Ex. Studio Wave" value="${im ? esc(im.nome) : ''}"></div>
      <div class="fgrp"><label>Tipo</label><div class="opts" id="ei_tipo">${TIPOS_I.map(t => `<button class="opt ${t === tipo ? 'on' : ''}" data-v="${t}" onclick="pickOpt(this)">${t}</button>`).join('')}</div></div>
      <div class="fgrp"><label>Cor</label><div class="opts" id="ei_cor">${COLORS.map(k => `<button class="cdot ${k === cor ? 'on' : ''}" data-v="${k}" onclick="pickOpt(this)"><i style="background:var(--${k})"></i></button>`).join('')}</div></div>
      ${campoValor('ei_mercado', 'Valor do imóvel hoje', im ? im.mercado : 0, m, 'Valor de mercado, ou o valor total do contrato se ainda estiver na planta.')}
      ${campoValor('ei_devedor', 'Saldo devedor', im ? im.devedor : 0, m, 'Quanto ainda falta pagar. Zero se já está quitado.')}
      ${campoValor('ei_investido', 'Total investido', im ? im.investido : 0, m)}
      ${campoValor('ei_venda', 'Venda estimada', im ? im.venda : 0, m, 'Por quanto você acha que vende. Deixe zero se não quiser projetar retorno.')}
      <div class="fgrp" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div><label>Parcelas pagas</label><input id="ei_pagas" inputmode="numeric" value="${im ? +im.pagas || 0 : 0}"></div>
        <div><label>Total de parcelas</label><input id="ei_total" inputmode="numeric" value="${im ? +im.total || 0 : 0}"></div></div>
    </div>
    <div class="mfoot">${im ? `<button class="btn del" onclick="excluirImovel('${esc(im.id)}', this)">Excluir</button>` : ''}
      <button class="btn ghost" onclick="closeModal()">Cancelar</button><button class="btn ac" id="eiBtn" onclick="salvarImovel(${im ? `'${esc(im.id)}'` : ''})">${IC.check}Salvar</button></div>`);
  setTimeout(() => { const el = im ? $('#ei_parc') : $('#ei_nome'); if (el){ el.focus(); el.select && el.select(); } }, 80);
}
function salvarImovel(id){
  const nome = ($('#ei_nome').value || '').trim();
  if (!nome){ toast('Dê um nome para o imóvel'); $('#ei_nome').focus(); return; }
  const v = {
    nome, tipo: ($('#ei_tipo .on') || {}).dataset.v || 'Outro', cor: ($('#ei_cor .on') || {}).dataset.v || 'coral',
    mercado: parseNum($('#ei_mercado').value), devedor: parseNum($('#ei_devedor').value), investido: parseNum($('#ei_investido').value),
    venda: parseNum($('#ei_venda').value), pagas: Math.max(0, parseInt($('#ei_pagas').value) || 0), total: Math.max(0, parseInt($('#ei_total').value) || 0)
  };
  gravarComDados(D => {
    if (id){ const im = D.imoveis.find(x => x.id === id); if (im) Object.assign(im, v); }
    else D.imoveis.push(Object.assign({ id: uid('im'), moeda:'BRL' }, v));
  }, id ? 'Imóvel atualizado' : nome + ' adicionado', $('#eiBtn'));
}
function registrarParcela(id){
  const val = parseNum($('#ei_parc').value);
  if (!(val > 0)){ toast('Digite o valor da parcela'); $('#ei_parc').focus(); return; }
  gravarComDados(D => {
    const im = D.imoveis.find(x => x.id === id); if (!im) return;
    im.devedor = Math.max(0, Math.round(((+im.devedor || 0) - val) * 100) / 100);
    im.investido = Math.round(((+im.investido || 0) + val) * 100) / 100;
    im.pagas = (+im.pagas || 0) + 1;
    (im.parcelas = im.parcelas || []).push({ data: todayISO(), valor: val });
  }, 'Parcela registrada', $('#eiParcBtn'));
}
function excluirImovel(id, btn){
  if (!btn.dataset.arm){ btn.dataset.arm = 1; btn.textContent = 'Confirmar exclusão'; setTimeout(() => { if (btn.isConnected){ delete btn.dataset.arm; btn.textContent = 'Excluir'; } }, 4000); return; }
  gravarComDados(D => { D.imoveis = D.imoveis.filter(x => x.id !== id); }, 'Imóvel excluído', btn);
}
function openEditWallet(id){
  const i = id ? S.contas.findIndex(x => x.id === id) : -1, c = i >= 0 ? S.contas[i] : null;
  const moeda = c ? c.moeda || 'BRL' : 'USD', cor = c ? c.cor || COLORS[i % COLORS.length] : COLORS[S.contas.length % COLORS.length];
  openModal(`
    <div class="mhead"><div><small>${c ? 'Editar wallet' : 'Nova wallet'}</small><h3>${c ? esc(c.nome) : 'Adicionar wallet'}</h3></div><button class="ibtn" onclick="closeModal()">${IC.close}</button></div>
    <div class="mbody">
      <div class="fgrp"><label>Nome</label><input id="ew_nome" maxlength="40" placeholder="Ex. Wise Andrey" value="${c ? esc(c.nome) : ''}"></div>
      <div class="fgrp"><label>Moeda</label><div class="opts" id="ew_moeda">${MOEDAS_W.map(m => `<button class="opt ${m === moeda ? 'on' : ''}" data-v="${m}" onclick="pickOpt(this)">${esc(sym(m))} ${m}</button>`).join('')}</div></div>
      <div class="fgrp"><label>Cor</label><div class="opts" id="ew_cor">${COLORS.map(k => `<button class="cdot ${k === cor ? 'on' : ''}" data-v="${k}" onclick="pickOpt(this)"><i style="background:var(--${k})"></i></button>`).join('')}</div></div>
      ${c ? '' : `<div class="fgrp"><label>Saldo de hoje</label><div class="as-in" style="width:100%"><span id="ew_sym">${esc(sym(moeda))}</span><input id="ew_saldo" inputmode="decimal" value="0,00" onfocus="this.select()"></div></div>`}
      ${c ? '<div class="hint" style="margin-top:0">Trocar a moeda não converte o saldo, só muda como ele é lido.</div>' : ''}
    </div>
    <div class="mfoot">${c ? `<button class="btn del" id="ewDel" onclick="excluirWallet('${c.id}', this)">Excluir</button>` : ''}
      <button class="btn ghost" onclick="closeModal()">Cancelar</button><button class="btn ac" id="ewBtn" onclick="salvarWallet(${c ? `'${c.id}'` : ''})">${IC.check}Salvar</button></div>`);
  setTimeout(() => { const el = $('#ew_nome'); if (el) el.focus(); }, 80);
}
function pickOpt(b){
  b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  if (b.parentElement.id === 'ew_moeda' && $('#ew_sym')) $('#ew_sym').textContent = sym(b.dataset.v);
}
async function gravarComDados(muda, okMsg, btn){
  btn.disabled = true; setSave('busy', 'Salvando');
  try {
    const D = parseData(await api('loadData', TOKEN));
    muda(D);
    await api('saveData', JSON.stringify(D), TOKEN);
    S = D; closeModal(); render(); setSave('', MODO_TESTE ? 'Salvo no teste' : 'Salvo na planilha'); toast(okMsg);
  } catch(e){
    btn.disabled = false; setSave('err', 'Erro ao salvar');
    if (isAuth(e)){ closeModal(); showLogin('Sua sessão expirou. Entre de novo.'); } else toast('Não consegui salvar. ' + (e && e.message || ''));
  }
}
function salvarWallet(id){
  const nome = ($('#ew_nome').value || '').trim(), moeda = ($('#ew_moeda .on') || {}).dataset.v || 'BRL', cor = ($('#ew_cor .on') || {}).dataset.v || 'blue';
  if (!nome){ toast('Dê um nome para a wallet'); $('#ew_nome').focus(); return; }
  const saldo = $('#ew_saldo') ? parseNum($('#ew_saldo').value) : 0;
  gravarComDados(D => {
    if (id){ const c = D.contas.find(x => x.id === id); if (c){ c.nome = nome; c.moeda = moeda; c.cor = cor; } }
    else D.contas.push({ id: uid('w'), nome, moeda, cor, saldoConfirmado: saldo, dataConfirmado: todayISO() });
  }, id ? 'Wallet atualizada' : 'Wallet ' + nome + ' adicionada', $('#ewBtn'));
}
function excluirWallet(id, btn){
  if (!btn.dataset.arm){ btn.dataset.arm = 1; btn.textContent = 'Confirmar exclusão'; setTimeout(() => { if (btn.isConnected){ delete btn.dataset.arm; btn.textContent = 'Excluir'; } }, 4000); return; }
  gravarComDados(D => { D.contas = D.contas.filter(x => x.id !== id); }, 'Wallet excluída. O histórico antigo continua.', btn);
}

function histCarteira(c, m){
  const h = historico().filter(x => x.contas && c.id in x.contas).reverse().slice(0, 6);
  if (!h.length) return `<div class="hint" style="margin-top:0">O histórico desta carteira começa a aparecer a partir da próxima atualização.</div>`;
  return `<label>Atualizações desta carteira</label><div class="wh-list">${h.map((x, i) => {
    const v = +x.contas[c.id] || 0, ant = h[i+1] ? +h[i+1].contas[c.id] || 0 : null, d = ant === null ? null : v - ant;
    return `<div class="wh-row"><span class="dt">${dLonga(x.data)}</span><span class="num ${d === null ? 'mut' : d >= 0 ? 'pos' : 'neg'}" style="font-size:12px">${d === null ? '' : (d >= 0 ? '+' : '−') + esc(money(Math.abs(d), m))}</span><span class="vv num">${esc(money(v, m))}</span></div>`;
  }).join('')}</div>`;
}

/* ---------- Atualizar saldos (dia 5 e dia 20) ---------- */
function openAtualizar(foco){
  if (!S.contas.length){ openEditWallet(); return; }
  const grupos = [...new Set(S.contas.map(c => c.moeda || 'BRL'))].sort((a,b) => a === 'BRL' ? -1 : b === 'BRL' ? 1 : 0);
  openModal(`
    <div class="mhead"><div><small>Conferir com o app do banco</small><h3>Atualizar saldos</h3></div><button class="ibtn" onclick="closeModal()">${IC.close}</button></div>
    <div class="mbody">
      <label>Data da conferência</label><input id="as_data" type="date" value="${todayISO()}" max="${todayISO()}">
      ${grupos.map(m => `<div class="as-g">Saldo em ${m === 'BRL' ? 'real' : m === 'USD' ? 'dólar' : esc((CUR[m] || {}).n || m)}</div>` +
        S.contas.map((c, i) => ({ c, i })).filter(x => (x.c.moeda || 'BRL') === m).map(({ c, i }) => `<div class="as-row" style="--acc:${accVar(c.cor, i)}">
        <span class="as-n"><span class="dot"></span><span>${esc(c.nome)}<em>${c.dataConfirmado ? 'último ' + dCurta(c.dataConfirmado) : 'sem conferência'}</em></span></span>
        <div class="as-in"><span>${esc(sym(m))}</span><input id="as_${c.id}" data-m="${esc(m)}" inputmode="decimal" value="${fmtIn(contaSaldo(c))}" onfocus="this.select()" oninput="somaAtualizar()"></div></div>`).join('')).join('')}
      <div class="as-sum" id="asSum"></div>
      <div class="hint">Digite o que aparece hoje em cada banco. O registro entra no histórico daqui e no gráfico de evolução do Gestão de Capital.</div>
    </div>
    <div class="mfoot"><button class="btn ghost" onclick="closeModal()">Cancelar</button><button class="btn ac" id="asBtn" onclick="salvarSaldos()">${IC.check}Salvar saldos</button></div>`);
  somaAtualizar();
  setTimeout(() => { const i = foco ? $('#as_' + foco) : $('.as-in input'); if (i){ i.focus(); i.select(); } }, 80);
}
function somaAtualizar(){
  const t = {}; document.querySelectorAll('.as-in input').forEach(el => { const m = el.dataset.m; t[m] = (t[m] || 0) + parseNum(el.value); });
  const el = $('#asSum'); if (!el) return;
  el.innerHTML = `<span class="num">${esc(money(t.BRL || 0, 'BRL'))} · ${esc(money(t.USD || 0, 'USD'))}</span><span class="num">Somados ${esc(money(somaEm(t, 'BRL'), 'BRL'))}</span>`;
}
/* Busca os dados mais novos antes de salvar para não apagar nada feito no Gestão de Capital */
async function salvarSaldos(so){
  const data = ($('#as_data') || $('#wm_data')).value || todayISO(), novos = {};
  S.contas.forEach(c => { if (so && c.id !== so) return; const el = $('#as_' + c.id); if (el) novos[c.id] = parseNum(el.value); });
  const btn = $('#asBtn'); btn.disabled = true; btn.textContent = 'Salvando';
  setSave('busy', 'Salvando');
  try {
    const D = parseData(await api('loadData', TOKEN));
    D.contas.forEach(c => { if (c.id in novos){ c.saldoConfirmado = novos[c.id]; c.dataConfirmado = data; } });
    /* total de todas as carteiras nessa data (as não atualizadas entram com o último valor) */
    const valores = {}, S0 = S; S = D;
    D.contas.forEach(c => { const m = c.moeda || 'BRL'; valores[m] = (valores[m] || 0) + contaSaldo(c); });
    S = S0;
    const taxas = {}; Object.keys(valores).forEach(m => { if (m !== 'BRL') taxas[m] = RATES[m] || 0; });
    /* valor de cada carteira conferida nesse dia (junta com o que já tinha na mesma data) */
    const mesmoDia = D.saldos.find(x => x.data === data), contasDia = Object.assign({}, mesmoDia && mesmoDia.contas || {}, novos);
    D.saldos = D.saldos.filter(x => x.data !== data);
    D.saldos.push({ id: uid('sd'), data, valores, taxas, contas: contasDia, auto: 1 });
    await api('saveData', JSON.stringify(D), TOKEN);
    S = D; closeModal(); render(); setSave('', MODO_TESTE ? 'Salvo no teste' : 'Salvo na planilha');
    toast('Saldos de ' + dLonga(data) + ' salvos');
    if (!so) setTimeout(openWA, 300);
  } catch(e){
    btn.disabled = false; btn.innerHTML = IC.check + 'Salvar saldos'; setSave('err', 'Erro ao salvar');
    if (isAuth(e)){ closeModal(); showLogin('Sua sessão expirou. Entre de novo e salve outra vez.'); }
    else toast('Não consegui salvar. Nada foi alterado. ' + (e && e.message || ''));
  }
}

/* ---------- WhatsApp ---------- */
function waTexto(){
  const t = porMoeda(), ult = ultimaAtualizacao() || todayISO(), int = v => (v < 0 ? '−' : '') + nf(v, 0);
  const linhas = [FLAG.BRL + ' Real (BRL): R$ ' + int(t.BRL || 0), FLAG.USD + ' Dólar (USD): ' + int(t.USD || 0)];
  Object.keys(t).filter(m => m !== 'BRL' && m !== 'USD').forEach(m => linhas.push((FLAG[m] || '') + ' ' + ((CUR[m] || {}).n || m) + ' (' + m + '): ' + sym(m) + ' ' + nf(t[m], decOf(m))));
  return '\u{1F4CA} Saldo em ' + dLonga(ult) + '\n\n' + linhas.join('\n') +
    '\n\nTotal em dólar: ' + money(somaEm(t, 'USD'), 'USD') + '\nTotal em real: ' + money(somaEm(t, 'BRL'), 'BRL');
}
function openWA(){
  const t = waTexto();
  openModal(`
    <div class="mhead"><div><small>Compartilhar</small><h3>Saldo no WhatsApp</h3></div><button class="ibtn" onclick="closeModal()">${IC.close}</button></div>
    <div class="mbody"><div class="wa-prev num">${esc(t).replace(/\n/g, '<br>')}</div>
      <div class="hint">Totais calculados com o dólar de hoje${FX.usd ? ', US$ 1 = R$ ' + nf(FX.usd, 4) : ''}.</div></div>
    <div class="mfoot"><button class="btn ghost" onclick="copiarWA()">${IC.copy}Copiar texto</button>
      <a class="btn w" style="text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">${IC.wa}Enviar no WhatsApp</a></div>`);
}
function copiarWA(){
  const t = waTexto(), ok = () => toast('Texto copiado');
  const fb = () => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch(e){ toast('Não consegui copiar'); } a.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(fb); else fb();
}

/* funções chamadas pelos botões da página */
Object.defineProperty(window, 'ELEVARE_DADOS', { get: () => S });
Object.assign(window, { openEditImovel, salvarImovel, registrarParcela, excluirImovel, openEditWallet, pickOpt, salvarWallet, excluirWallet, trocaModo, openWallet, nextPal, entrar, sair, carregar, setTab, setView, setPal, resetTeste, loadFX, openAtualizar, somaAtualizar, salvarSaldos, openWA, copiarWA, closeModal, waTexto });

/* ================== INÍCIO ================== */
carregar();
setInterval(() => { if (S) loadFX(); }, 30 * 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !S) return;
  if (!FX.at || Date.now() - new Date(FX.at) > 10 * 60 * 1000) loadFX();
});
}
