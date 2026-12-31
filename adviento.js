// Calendario de adviento con tu watchlist
(()=>{
const css=E('style');css.textContent=`#adv{width:min(820px,96vw)}#adv input{font:inherit;width:9.5em;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:6px}
.doors{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px;margin-top:14px}
.doors button{aspect-ratio:2/3;border-radius:10px;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;position:relative;overflow:hidden}
.doors button:disabled{opacity:.45;cursor:default}.doors .po{position:absolute;inset:0}
#res{text-align:center}#res .po{width:160px;height:240px;margin:10px auto}#res .big{font-size:1.5rem;min-height:4.5rem}`;document.head.append(css);
const dlg=E('dialog');dlg.id='adv';document.body.append(dlg);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let list=load('watchlist',[]),plan=load('adviento',null);
const noon=s=>new Date(s+'T12:00'),iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const btn=(text,fn)=>{const b=E('button',0,text);b.type='button';b.onclick=fn;return b};
async function art(f){const k=f.n+'|'+f.y;if(k in tm)return;try{const r=await fetch('https://tmdb-calendario.cabecx-blender.workers.dev/?query='+encodeURIComponent(f.n)+'&primary_release_year='+encodeURIComponent(f.y));if(!r.ok)return;tm[k]=(await r.json()).results[0]?.poster_path||'';save('tmdb',tm)}catch(e){}}
async function read(file){const msg=$('advmsg');try{let t;if(/\.zip$/i.test(file.name))t=await(await JSZip.loadAsync(file)).file('watchlist.csv').async('string');else t=await file.text();
const rows=csv(t).filter(r=>r.Name).map(r=>({n:r.Name,y:r.Year}));if(!rows.length)throw 0;list=rows;plan=null;save('watchlist',list);save('adviento',null);home()}catch(e){msg.textContent='No he podido leer la watchlist. Usa el ZIP de Letterboxd o watchlist.csv.'}}
function home(){dlg.textContent='';dlg.append(btn('Cerrar',()=>dlg.close()),E('h2',0,'Adviento de cine'));
const up=E('label','btn',list.length?'Actualizar watchlist':'Cargar mi watchlist'),inp=E('input'),msg=E('p','mut',list.length?list.length+' películas pendientes':'Elige tu ZIP de Letterboxd o watchlist.csv.');
inp.type='file';inp.accept='.zip,.csv';inp.style.cssText='position:absolute;opacity:0;width:1px';inp.onchange=()=>inp.files[0]&&read(inp.files[0]);up.append(inp);msg.id='advmsg';dlg.append(up,msg);
if(!list.length)return;
const field=(text,type,value)=>{const l=E('label',0,text+' '),i=E('input');i.type=type;i.value=value;if(type=='number'){i.min=1;i.max=90}l.append(i);l.style.cssText='display:inline-block;margin:4px 12px 4px 0';dlg.append(l);return i};
const s=field('Empieza','date',plan?.start||iso(new Date())),ev=field('Una peli cada (días)','number',plan?.every||3),to=field('Duración (días)','number',plan?.total||24);
let sure=!plan;const make=btn(plan?'Crear uno nuevo':'Crear calendario',()=>{if(!sure){sure=true;make.textContent='Confirmar: se borra el actual';return}
const every=Math.min(90,Math.max(1,Math.floor(+ev.value)||1)),total=Math.min(90,Math.max(1,Math.floor(+to.value)||24)),pool=shuffle(list),films={};
for(let d=0;d<total&&pool.length;d+=every)films[d]=pool.pop();plan={start:s.value||iso(new Date()),every,total,films,opened:{}};save('adviento',plan);home()});
dlg.append(E('br'),make);if(plan)doors()}
function doors(){const grid=E('div','doors'),today=noon(iso(new Date()));
for(let d=0;d<plan.total;d++){const date=noon(plan.start);date.setDate(date.getDate()+d);const f=plan.opened[d],b=btn('',()=>door(d,date));
b.disabled=date>today;if(f){b.append(poster(f))}else b.append(E('b',0,d+1),E('small',0,date.toLocaleDateString('es-ES',{day:'numeric',month:'short'})),E('span',0,b.disabled?'🔒':'🎁'));
b.setAttribute('aria-label','Día '+(d+1)+(f?': '+f.n:''));grid.append(b)}
dlg.append(E('p','mut','Las puertas se abren cuando llega su día.'),grid)}
function door(d,date){dlg.textContent='';const res=E('div');res.id='res';dlg.append(btn('Volver',home),E('h2',0,'Día '+(d+1)+', '+date.toLocaleDateString('es-ES',{day:'numeric',month:'long'})),res);
const show=async(f,roulette)=>{res.textContent='';await art(f);res.append(poster(f),E('p','big',f.n+' ('+f.y+')'));if(roulette)res.append(btn('Girar otra vez',spin))};
const keep=f=>{plan.opened[d]=f;save('adviento',plan)};
function spin(){const used=new Set(Object.values({...plan.films,...plan.opened}).map(f=>f.n+f.y));let pool=list.filter(f=>!used.has(f.n+f.y));if(!pool.length)pool=list;
const win=shuffle(pool)[0],name=E('p','big');res.textContent='';res.append(name);let i=0;
(function tick(){if(!name.isConnected)return;if(i<22){name.textContent=list[Math.floor(Math.random()*list.length)].n;setTimeout(tick,50+i*i*.8);i++}else{keep(win);show(win,true)}})()}
if(plan.films[d]){keep(plan.films[d]);show(plan.films[d])}else if(plan.opened[d])show(plan.opened[d],true);else res.append(E('p',0,'Hoy no hay peli asignada. ¡Prueba la ruleta!'),btn('Girar la ruleta',spin))}
const open=btn('🎁 Adviento de cine',()=>{const a=$('amb');if(a)a.textContent='';home();dlg.showModal()});$('g').before(E('p'));$('g').previousSibling.append(open);
})();
