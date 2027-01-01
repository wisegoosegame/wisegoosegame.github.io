// Formulário de feedback. As respostas vão para o endereço FEEDBACK (config.js).
// Cada opção envia um código fixo, igual nas duas línguas, para a folha ser fácil de contar.
{
const $=i=>document.getElementById(i);
const T={
pt:{title:'Feedback, Who’s Wise Goose',back:'Voltar ao site',h1:'O que mudavas no jogo?',intro:'Demora um minuto e é anónimo. Responde só ao que quiseres.',
 players:['Quantos jogaram?',['2','3','4','5']],fun:['Divertiram-se?',['Pouco','Mais ou menos','Muito']],length:['Quanto tempo durou o jogo?',['Menos de 15 min','15 a 30 min','30 a 45 min','Mais de 45 min']],
 cards:['Cada carta apareceu quantas vezes?','Pensa nas cartas que te calharam na mão.',['Poucas','Na medida','A mais']],
 stuck:['Houve impasses?','A pergunta andava às voltas e o jogo não avançava.',['Nunca','Uma ou duas vezes','Muitas vezes']],
 time:['O tempo chegou?',{read:'Para ler a pergunta',answer:'Para responder',swap:'Depois de trocar a pergunta'},['Pouco','Certo','Demais']],
 rules:['As regras foram fáceis de perceber?',['Sim','Mais ou menos','Não']],confusing:'Que regra causou dúvidas?',change:'Se mudasses uma coisa, o que era?',
 send:'Enviar',sending:'A enviar…',note:'Não pedimos nome nem e-mail. Por favor, não escrevas dados pessoais.',priv:'Privacidade',empty:'Responde a pelo menos uma pergunta antes de enviar.',fail:'Não foi possível enviar. As tuas respostas continuam aqui. Verifica a ligação e tenta outra vez.',
 dh:'Obrigado!',dp:'A tua resposta vai ajudar a afinar o jogo.',play:'Abrir a app',ch:'Abre em breve',cp:'Estamos a preparar o formulário. Volta daqui a uns dias.'},
en:{title:'Feedback, Who’s Wise Goose',back:'Back to the site',h1:'What would you change?',intro:'It takes a minute and it’s anonymous. Answer only what you like.',
 players:['How many of you played?',['2','3','4','5']],fun:['Did you have fun?',['Not much','It was OK','A lot']],length:['How long was the game?',['Under 15 min','15 to 30 min','30 to 45 min','Over 45 min']],
 cards:['How often did each card turn up?','Think of the cards you had in your hand.',['Too rarely','Just right','Too often']],
 stuck:['Did the game get stuck?','The question kept moving around and nothing happened.',['Never','Once or twice','Many times']],
 time:['Was there enough time?',{read:'To read the question',answer:'To answer',swap:'After the question was swapped'},['Too little','Just right','Too much']],
 rules:['Were the rules easy to follow?',['Yes','More or less','No']],confusing:'Which rule was confusing?',change:'If you could change one thing, what would it be?',
 send:'Send',sending:'Sending…',note:'We don’t ask for your name or email. Please don’t include personal details.',priv:'Privacy (in Portuguese)',empty:'Answer at least one question before sending.',fail:'We couldn’t send it. Your answers are still here. Check your connection and try again.',
 dh:'Thank you!',dp:'Your answers will help us fine-tune the game.',play:'Open the app',ch:'Opening soon',cp:'We’re getting the form ready. Come back in a few days.'}};
const LVL=['pouco','certo','demais'],FREQ=['nunca','algumas','muitas'];
const url=typeof FEEDBACK=='string'&&/^https:\/\//.test(FEEDBACK)?FEEDBACK:'';
let lang=(new URLSearchParams(location.search).get('lang')||navigator.language||'pt').toLowerCase().startsWith('pt')?'pt':'en',state='',busy=false;

const radios=(name,vals,labels,by)=>`<div class="opts${vals.length>3&&name!='jogadores'?' four':''}"${by?` role="radiogroup" aria-labelledby="${by}"`:''}>${vals.map((v,i)=>`<label><input type="radio" name="${name}" value="${v}"><span>${labels[i]}</span></label>`).join('')}</div>`;
const field=(title,inner,hint)=>`<fieldset><legend>${title}</legend>${hint?`<p class="hint">${hint}</p>`:''}${inner}</fieldset>`;
const text=(name,title)=>`<div class="panel"><label for="${name}">${title}</label><textarea id="${name}" name="${name}" maxlength="1000"></textarea></div>`;
const values=()=>Object.fromEntries([...new FormData($('f'))].map(([k,v])=>[k,v.trim()]).filter(([,v])=>v));

const render=()=>{
  const t=T[lang],old=values();
  document.documentElement.lang=lang=='pt'?'pt-PT':'en';document.title=t.title;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==lang));
  $('f').innerHTML=
    field(t.players[0],radios('jogadores',['2','3','4','5'],t.players[1]))+
    field(t.fun[0],radios('diversao',['pouco','medio','muito'],t.fun[1]))+
    field(t.cards[0],['target','steal','swap','clue','deflect'].map(k=>`<div class="row"><div class="n" id="l-${k}"><img src="img/${k}.svg" alt="">${k[0].toUpperCase()+k.slice(1)}</div>${radios(k,LVL,t.cards[2],'l-'+k)}</div>`).join(''),t.cards[1])+
    field(t.stuck[0],radios('impasses',FREQ,t.stuck[2]),t.stuck[1])+
    field(t.time[0],[['read','tempo_ler'],['answer','tempo_responder'],['swap','tempo_troca']].map(([k,n])=>`<div class="row t"><div class="n" id="l-${n}">${t.time[1][k]}</div>${radios(n,LVL,t.time[2],'l-'+n)}</div>`).join(''))+
    field(t.length[0],radios('duracao',['<15','15-30','30-45','>45'],t.length[1]))+
    field(t.rules[0],radios('regras',['sim','medio','nao'],t.rules[1]))+
    text('duvidas',t.confusing)+text('mudar',t.change)+
    `<div class="hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
    <p class="note">${t.note} <a href="legal.html#feedback">${t.priv}</a></p><div id="msg" role="alert"></div><button class="btn" id="send"></button>`;
  for(const[k,v]of Object.entries(old)){const e=$('f').elements[k];if(e)e.value=v}
  status();
};
const status=()=>{$('msg').textContent=state?T[lang][state]:'';$('send').disabled=busy;$('send').textContent=T[lang][busy?'sending':'send']};
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;render()});
$('f').onsubmit=async e=>{
  e.preventDefault();if(busy)return;
  const a=values();
  if(!Object.keys(a).some(k=>k!='website')){state='empty';return status()}
  busy=true;state='';status();
  try{
    // text/plain evita o pedido prévio de CORS, que o Apps Script não aceita
    const r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...a,lingua:lang}),signal:AbortSignal.timeout(20000)});
    if(!(await r.json()).ok)throw 0;
    $('body').hidden=true;$('done').hidden=false;$('dh').focus();scrollTo(0,0);
  }catch{state='fail'}
  busy=false;status();
};
render();
if(!url){$('body').hidden=true;$('closed').hidden=false}
}
