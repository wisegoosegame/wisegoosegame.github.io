{
const APP='app/index.html',$=i=>document.getElementById(i),web=u=>/^https:\/\//.test(u||'')?u:'';
const V=LOJA.vendedor,aberta=LOJA.preco>0&&web(LOJA.pagamento)&&LOJA.portes&&LOJA.entrega&&LOJA.arbitragem&&Object.values(V).every(x=>x);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const euro=n=>n.toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
if($('c1')){
  const app=c=>el('a',{className:'btn '+c,href:APP,textContent:'Experimentar a app'}),lista=()=>el('a',{className:'btn',href:web(LOJA.listaEspera),textContent:'Avisem-me quando sair'});
  $('c1').append(...(aberta?[el('a',{className:'btn',href:'#comprar',textContent:'Comprar por '+euro(LOJA.preco)}),app('b')]:web(LOJA.listaEspera)?[lista(),app('b')]:[app('')]));
  $('shop').append(...(aberta?[el('div',{className:'price',textContent:euro(LOJA.preco)}),el('a',{className:'btn',href:web(LOJA.pagamento),textContent:'Comprar'}),el('small',{textContent:`Impostos incluídos. Portes: ${LOJA.portes}. Entrega: ${LOJA.entrega}. Tens 14 dias para devolver.`})]
    :[el('h3',{textContent:'Em breve à venda'}),el('p',{textContent:'Estamos a preparar a primeira edição. Até lá, espreita as perguntas e o honk na app.'}),web(LOJA.listaEspera)?lista():app('')]));
  $('seller').append(...(V.nome?[V.nome,V.nif&&'NIF '+V.nif,V.morada,V.email,V.telefone].filter(Boolean).map(t=>el('div',{textContent:t})):[el('div',{textContent:'Os dados do vendedor aparecem aqui antes da abertura da loja.'})]));
  $('rays').innerHTML=Array.from({length:14},(_,i)=>`<path transform="rotate(${i*360/14} 860 380)" d="M860 380L760-900h200z"/>`).join('');
  $('deck').replaceChildren(...[['target','Target','Passa a pergunta a quem quiseres.'],['steal','Steal','Rouba a pergunta. Agora é tua.'],['swap','Swap','Troca a pergunta por outra, às cegas.'],['clue','Clue','Ao responder, tira uma opção errada.'],['deflect','Deflect','Anula a última carta. Até outro Deflect.']].map(([k,n,t])=>el('figure',{},el('img',{src:`img/card-${k}.webp`,alt:'Carta '+n,width:384,height:544}),el('figcaption',{},el('b',{textContent:n}),t))));
  let ac,t;const tone=(f,s,d,v,y)=>{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+s;o.type=y;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*.72,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)};
  const ph=(c,i,h,p,b)=>{$('scr').className='scr '+c;$('pi').src=`img/${i}.svg`;$('pt').textContent=h;$('pp').textContent=p;$('pb').disabled=!b;if(b)$('pb').textContent=b};
  $('pb').onclick=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}
    ph('go','swap','Joguem cartas!','Quem fica com a pergunta?','');t=setInterval(()=>tone(900,0,.04,.07,'square'),500);
    setTimeout(()=>{clearInterval(t);for(const s of[0,.32]){tone(440,s,.26,.35,'sawtooth');tone(335,s,.26,.3,'square')}ph('hk','target','Honk!','Quem tem a pergunta responde já.','Outra vez')},3000+Math.random()*5000)};
}
document.querySelectorAll('[data-v]').forEach(e=>{const k=e.dataset.v,v=k in V?V[k]:k=='preco'?(LOJA.preco?euro(LOJA.preco):''):LOJA[k];e.textContent=v||`[por preencher: ${e.dataset.n}]`});
if(web(FEEDBACK))document.querySelectorAll('[data-fb]').forEach(e=>e.hidden=false);
if($('draft'))$('draft').hidden=!!aberta;
}
