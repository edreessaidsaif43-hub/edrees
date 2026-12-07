/* مكتبتي التفاعلية — المناهج العمانية: محرك الكتاب ثلاثي الأبعاد، الأصوات، الأنشطة */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const B=window.BASE||'';
const store={get(k,d=''){try{return localStorage.getItem('dh_'+k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem('dh_'+k,v)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON={
 say:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/></svg>'};
const LOGO='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#f2a33a"/><path d="M8 27c4-2 8-2 12 0 4-2 8-2 12 0V13c-4-2-8-2-12 0-4-2-8-2-12 0z" fill="#fff"/><path d="M20 13v14" stroke="#c2185b" stroke-width="2"/><path d="M20 4l2 4h-4z" fill="#c2185b"/></svg>';

/* ---------- shell ---------- */
const top=$('header.top');
const crumbs=[['index.html','المكتبة'],...(window.CRUMBS||[])];
top.innerHTML=`<a class="brand" href="${B}index.html">${LOGO}<span>مكتبتي التفاعلية<small>المناهج العُمانية · الصفوف ١–١٢</small></span></a>
<nav class="nav crumbs" aria-label="مسار التصفح">${crumbs.map(([h,t],i)=>i===crumbs.length-1?`<a class="c cur" aria-current="page">${esc(t)}</a>`:`<a class="c${i===crumbs.length-2?' par':''}" href="${B}${h}">${esc(t)}</a><i>›</i>`).join('')}
${window.DL&&window.SHOWDL?`<a class="tbtn dl" href="${esc(window.DL)}" ${window.DLEXT?'target="_blank" rel="noopener"':`download="${esc(window.DLNAME||'درس.html')}"`}>${ICON.dl}<span class="lb">${esc(window.DLLABEL||'تحميل الدرس')}</span></a>`:''}
${window.DL&&window.SHOWDL?(window.EXTRA?`<a class="tbtn extra" href="${esc(window.EXTRA.href)}">${esc(window.EXTRA.label)}</a>`:'<span class="tbtn-slot" aria-hidden="true"></span>'):''}
<button class="tbtn" id="setOpen" aria-label="إعدادات الصوت">${ICON.gear}<span class="lb">الأصوات</span></button></nav>`;
document.body.insertAdjacentHTML('beforeend',`
<div class="modal" id="setM" role="dialog" aria-modal="true" aria-labelledby="setT"><div class="sheet">
<h2 id="setT">الأصوات</h2>
<p class="note">جميع الأصوات بشرية الطابع مولّدة من Google AI Studio فقط — لا يُستخدم صوت المتصفح الآلي.</p>
<label for="sIn">مصدر الصوت</label><select id="sIn"><option value="auto">Google AI Studio</option></select>
<label for="qIn">ملف تلاوة (اختياري)</label><input id="qIn" type="file" accept="audio/*">
<p class="note">آيات القرآن تُتلى بصوت قارئ (الحصري) ولا تُقرأ بصوت آلي. إن لم تعمل التلاوة هنا فارفع ملف تلاوة السورة.</p>
<span class="status" id="vStat"></span>
<div class="acts"><button class="btn" id="vSave">حفظ</button><button class="btn ora" id="vTest">تجربة الصوت</button><button class="btn mag" id="vClose">إغلاق</button></div>
</div></div><div class="toast" id="toast" role="status"></div><div class="stars" id="stars"></div>`);
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3800)}
window.toast=toast;
/* ---------- sounds ---------- */
let AC;function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC}catch(e){return null}}
/* free memory when leaving a page (iPhone Safari keeps old pages in memory and crashes) */
(()=>{try{const og=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...r){const c=og.call(this,t,...r);try{if(c&&/webgl/i.test(t)){const L=window.__GLC=window.__GLC||[];if(!L.includes(this))L.push(this)}}catch(e){}return c}}catch(e){}
 try{const O=window.AudioContext||window.webkitAudioContext;if(O){const W=function(...r){const c=new O(...r);(window.__ACS=window.__ACS||[]).push(c);return c};W.prototype=O.prototype;window.AudioContext=W;if(window.webkitAudioContext)window.webkitAudioContext=W}}catch(e){}})();
addEventListener('pagehide',()=>{try{if((window.__ACS||[]).length||(window.__GLC||[]).length)window.__freed=1;(window.__ACS||[]).forEach(c=>{try{c.close()}catch(e){}});window.__ACS=[]}catch(e){}AC=null;
 try{(window.__GLC||[]).forEach(c=>{let g=null;try{g=c.getContext('webgl')||c.getContext('experimental-webgl')}catch(e){}const x=g&&g.getExtension('WEBGL_lose_context');if(x)x.loseContext()})}catch(e){}
 try{document.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}})}catch(e){}});
addEventListener('pageshow',e=>{if(e.persisted&&window.__freed)location.reload()});
function beep(f,d=.15,type='sine',v=.15,at=0){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime+at);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+at+d);o.connect(g).connect(c.destination);o.start(c.currentTime+at);o.stop(c.currentTime+at+d)}
function rustle(){/* page-turn sound disabled */}
function celebrate(say=true){[523,659,784,1047].forEach((f,i)=>beep(f,.25,'triangle',.12,i*.09));const s=$('#stars');for(let i=0;i<40;i++){const e=document.createElement('i');e.style.cssText=`left:${Math.random()*100}%;top:${-5+Math.random()*25}%;background:${['#c2185b','#f2a33a','#1f7a8c','#2e9e5b','#f5d046'][i%5]};animation-delay:${Math.random()*.3}s`;s.appendChild(e);setTimeout(()=>e.remove(),1900)}
 if(say){const p=['أَحْسَنْتَ! بارَكَ اللهُ فيكَ','مُمْتازٌ! إِجابَةٌ صَحيحَةٌ','رائِعٌ! أَحْسَنْتَ'];const i=Math.floor(Math.random()*3);V.play('praise-'+i,p[i])}}
let wn=0;function wrong(){beep(220,.25,'square',.06);if(++wn%2===1)toast(['حاوِلْ مَرَّةً أُخْرى، أَنْتَ قادِرٌ!','فَكِّرْ قَليلًا ثُمَّ جَرِّبْ مِنْ جَديدٍ','اقْتَرَبْتَ! حاوِلْ ثانِيَةً'][Math.floor(wn/2)%3])}

/* ---------- voices: AI Studio files only (no browser TTS) ---------- */
const V={manifest:{},audio:new Audio(),btn:null,
 async init(){if(window.__VM){this.manifest=window.__VM;this.inline=true;return}try{const r=await fetch(B+'manifest.json',{cache:'no-cache'});if(r.ok)this.manifest=await r.json()}catch(e){}},
 stop(){this.audio.pause();if(this.btn)this.btn.classList.remove('playing');this.btn=null},
 mark(b){this.stop();this.btn=b;if(b)b.classList.add('playing')},
 done(){if(this.btn)this.btn.classList.remove('playing');this.btn=null},
 playUrl(u){return new Promise((res,rej)=>{const a=this.audio;a.src=u;a.onended=()=>{this.done();res()};a.onerror=()=>rej(new Error('audio'));a.play().catch(rej)})},
 async play(id,text,voice,btn,nar){this.mark(btn);
  if(this.manifest[id]){try{return await this.playUrl(this.inline?this.manifest[id]:B+this.manifest[id])}catch(e){}}
  return this.speak(text,voice)},
 speak(text,voice){this.done();if(text)toast('🎧 '+(text.length>70?text.slice(0,70)+'…':text));return Promise.resolve()}};
/* Quran recitation — real reciter, never TTS */
let qFile=null;const pad=n=>String(n).padStart(3,'0');
const Q={async play(list,onAyah,S=1){V.stop();
 if(qFile&&list.length>1){onAyah&&onAyah(0);try{await V.playUrl(qFile)}catch(e){}onAyah&&onAyah(-1);return}
 for(const n of list){onAyah&&onAyah(n);const srcs=[];if(V.manifest.quran)srcs.push(B+`audio/common/quran-${pad(S)}${pad(n)}.mp3`);srcs.push(`https://everyayah.com/data/Husary_128kbps/${pad(S)}${pad(n)}.mp3`);
  let ok=false;for(const s of srcs){try{await V.playUrl(s);ok=true;break}catch(e){}}
  if(!ok){toast('التلاوة لا تعمل في هذه المعاينة. ارفع ملف التلاوة من زر «الأصوات» أو افتح الموقع من استضافتك.');break}}
 onAyah&&onAyah(-1)}};

/* settings modal */
const M=$('#setM');function stat(){const n=Object.keys(V.manifest||{}).filter(k=>k!=='quran').length;$('#vStat').textContent=n?`${n.toLocaleString('ar-EG')} مقطعاً صوتياً جاهزاً من Google AI Studio`:'لم تُضف ملفات الأصوات بعد'}
$('#setOpen').onclick=()=>{$('#sIn').value=store.get('src','auto');stat();M.classList.add('open');$('#sIn').focus()};
$('#vClose').onclick=()=>M.classList.remove('open');M.onclick=e=>{if(e.target===M)M.classList.remove('open')};
$('#vSave').onclick=()=>{store.set('src',$('#sIn').value);toast('تم الحفظ')};
$('#vTest').onclick=e=>{store.set('src',$('#sIn').value);V.play('test','السَّلامُ عَلَيْكُمْ يا أَصْدِقائي، هَيّا نَتَعَلَّمُ مَعًا.',null,e.currentTarget)};
$('#qIn').onchange=e=>{const f=e.target.files[0];if(f){qFile=URL.createObjectURL(f);toast('تمت إضافة ملف التلاوة')}};
addEventListener('keydown',e=>{if(e.key==='Escape')M.classList.remove('open')});

/* ---------- progress (this browser only) ---------- */
const LID=(location.pathname.split('/').pop()||'index').replace('-offline','').replace('.html','');
const PROG={total:0,get(){try{return JSON.parse(localStorage.getItem('dh_p_'+LID)||'[]')}catch(e){return[]}},
 done(el){const a=el&&el.closest('[data-act]');if(!a||!this.total)return;const d=this.get();const k=+a.dataset.act;if(d.includes(k))return;d.push(k);
  try{localStorage.setItem('dh_p_'+LID,JSON.stringify(d));localStorage.setItem('dh_pt_'+LID,this.total)}catch(e){}this.paint();
  if(d.length===this.total)setTimeout(()=>toast('أَحْسَنْتَ! أَنْجَزْتَ كُلَّ أَنْشِطَةِ الدَّرْسِ'),900)},
 paint(){const e=$('#prog');if(!e)return;const n=this.get().length;e.innerHTML=`<b>${n.toLocaleString('ar-EG')}</b>/${this.total.toLocaleString('ar-EG')}<span class="bar"><i style="width:${Math.round(n/this.total*100)}%"></i></span>`;
  e.setAttribute('aria-label',`أنجزت ${n} من ${this.total} أنشطة`);$$('[data-act]').forEach(a=>a.classList.toggle('actdone',this.get().includes(+a.dataset.act)))}};window.actDone=el=>{try{PROG.done(el)}catch(e){}};window.PROG=PROG;
if(window.DL||window.CRUMBS&&location.pathname.match(/g\d+-/)){try{localStorage.setItem('dh_last',JSON.stringify({u:(p=>{const s=p.split('/'),n=s.pop().replace('-offline',''),d=s.pop()||'';return(/^g\d+$/.test(d)?d+'/':'')+n})(location.pathname),t:document.title,at:Date.now()}))}catch(e){}}

/* ---------- 3D book ---------- */
const tpl=$('#pages'),book=$('#book');
if(tpl){
 $$('.say',tpl.content).forEach(b=>{if(!b.innerHTML.trim())b.innerHTML=ICON.say;b.setAttribute('aria-label','استمع')});
 $$('.memo',tpl.content).forEach(m=>{m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')});
 $$('.trace',tpl.content).forEach(m=>{m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')});
 $$('.quiz,.place,.picks,.order,.trace,.sim',tpl.content).forEach((a,i)=>a.dataset.act=i);
 PROG.total=$$('[data-act]',tpl.content).length;
 const pages=[...tpl.content.children].filter(e=>e.tagName==='SECTION');let leaves=[],t=0,mode='',pw=0,ph=0;
 const ctrl=$('#ctrl'),toc=$('#toc');
 ctrl.innerHTML=(PROG.total?`<span class="prog" id="prog" title="الأنشطة المنجزة"></span>`:'')+`<button class="fl" id="bPrev" aria-label="الصفحة السابقة">${ICON.prev}</button><span class="pageinfo" id="pInfo"></span><button class="fl" id="bNext" aria-label="الصفحة التالية">${ICON.next}</button><button class="fl sm" id="bFull" aria-label="ملء الشاشة" title="ملء الشاشة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
 $('#bFull').onclick=()=>{const d=document,B=d.body,on=!B.classList.contains('bookfs');B.classList.toggle('bookfs',on);try{if(on){const r=d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen;if(r){const p=r.call(d.documentElement);if(p&&p.catch)p.catch(()=>{})}}else if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}}catch(e){}mode='';setTimeout(build,60)};
 const fsc=()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement))document.body.classList.remove('bookfs');setTimeout(()=>{try{lw=innerWidth;lh=innerHeight}catch(e){}mode='';build()},150)};addEventListener('fullscreenchange',fsc);addEventListener('webkitfullscreenchange',fsc);
 toc.innerHTML=pages.map((p,i)=>p.dataset.title?`<button data-go="${i}">${p.dataset.title}</button>`:'').join('');setTimeout(()=>{try{size()}catch(e){}},350);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{size()}catch(e){}});
 function face(i,side){const f=document.createElement('div');f.className='face '+side;const p=pages[i];
  if(p){const c=p.cloneNode(true);c.classList.add('pg');f.appendChild(c);if(p.classList.contains('cover'))f.classList.add('cover');if(p.classList.contains('backc'))f.classList.add('backc');
   if(!p.classList.contains('cover')){const n=document.createElement('div');n.className='pnum';n.textContent=(i).toLocaleString('ar-EG');f.appendChild(n)}}
  else f.innerHTML='<div class="pg"></div>';return f}
 function size(){$$('.face .pg',book).forEach(p=>delete p.dataset.fit);setTimeout(more,60);const tH=top.offsetHeight,avW=Math.min(innerWidth-16,1500),avH=Math.max(380,innerHeight-tH-ctrl.offsetHeight-toc.offsetHeight-72),r=.74;
  pw=Math.floor(mode==='single'?Math.min(avW,avH*r):Math.min(avW/2,avH*r));ph=Math.floor(pw/r);
  book.style.width=(mode==='single'?pw:pw*2)+'px';book.style.height=ph+'px';leaves.forEach(l=>{l.style.width=pw+'px';l.style.height=ph+'px'})}
 function build(){const m=innerWidth<760?'single':'spread';if(m===mode){size();return}
  const pg=mode?curPage():0;mode=m;book.innerHTML='';book.classList.toggle('single',m==='single');leaves=[];
  const n=m==='single'?pages.length:Math.ceil(pages.length/2);
  for(let i=0;i<n;i++){const l=document.createElement('div');l.className='leaf';
   if(m==='single'){l.append(face(i,'front'))}else{l.append(face(2*i,'front'),face(2*i+1,'back'))}
   book.appendChild(l);leaves.push(l)}
  ['l','r'].forEach(k=>{const e=document.createElement('div');e.className='edge '+k;book.appendChild(e)});
  const hl=document.createElement('button'),hr=document.createElement('button');hl.className='hot l';hr.className='hot r';hl.setAttribute('aria-label','الصفحة التالية');hr.setAttribute('aria-label','الصفحة السابقة');hl.onclick=()=>go(1);hr.onclick=()=>go(-1);book.append(hl,hr);
  size();t=m==='single'?pg:Math.ceil(pg/2);render(true);PROG.paint();setTimeout(more,60)}
 function more(){$$('.face .pg',book).forEach(p=>{const pin=p.querySelector('.pgin');if(pin&&!p.dataset.fit){p.dataset.fit=1;let f=1;pin.style.fontSize='';while(p.scrollHeight>p.clientHeight+2&&f>.84){f-=.04;pin.style.fontSize=`calc(clamp(11px,4.3cqw,22px)*${f.toFixed(2)})`}}const f=()=>p.classList.toggle('more',p.scrollHeight-p.clientHeight-p.scrollTop>24);if(!p.dataset.mw){p.dataset.mw=1;p.addEventListener('scroll',f,{passive:true})}f()})}
 function curPage(){return mode==='single'?t:Math.max(0,2*t-1)}
 function render(silent){leaves.forEach((l,i)=>{const on=i<t;l.classList.toggle('turned',on);l.style.zIndex=on?i+1:leaves.length-i+1;l.style.display=Math.abs(i-t)<=2||(mode==='spread'&&Math.abs(i-(t-1))<=2)?'':'none';l.inert=mode==='single'?i!==t:!(i===t||i===t-1)});
  book.style.setProperty('--el',Math.min(14,leaves.length-t)+'px');book.style.setProperty('--er',Math.min(14,t)+'px');book.classList.toggle('closed',t===0);book.classList.toggle('ended',mode==='spread'?t===leaves.length:t===leaves.length-1);
  [t-2,t-1,t,t+1,t+2].forEach(i=>{const l=leaves[i];if(l)l.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')})});
  if(mode==='spread')book.style.transform=`translateX(${t===0?pw/2:t===leaves.length?-pw/2:0}px)`;else book.style.transform='';
  const last=mode==='single'?leaves.length-1:leaves.length;$('#bPrev').disabled=t===0;$('#bNext').disabled=t>=last;
  const a=curPage(),b=mode==='spread'?Math.min(2*t,pages.length-1):a;
  $('#pInfo').textContent=t===0?'الغلاف':(mode==='spread'&&a!==b?`${a.toLocaleString('ar-EG')} – ${b.toLocaleString('ar-EG')}`:`صفحة ${b.toLocaleString('ar-EG')}`);
  $$('button',toc).forEach(x=>{const g=+x.dataset.go;x.classList.toggle('on',g===a||g===b)});if(!silent){rustle();V.stop()}}
 function go(d){const last=mode==='single'?leaves.length-1:leaves.length;const n=Math.max(0,Math.min(last,t+d));if(n!==t){t=n;render()}}
 window.bookGo=p=>{t=mode==='single'?p:Math.ceil(p/2);render()};
 $('#bNext').onclick=()=>go(1);$('#bPrev').onclick=()=>go(-1);
 toc.onclick=e=>{const b=e.target.closest('[data-go]');if(b)bookGo(+b.dataset.go)};
 addEventListener('keydown',e=>{if(M.classList.contains('open')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const kt=e.target;if(kt&&kt.closest&&kt.closest('input,textarea,select,[contenteditable],[contenteditable=""],.sim,.gm,#gm,#reward,dialog,[role=dialog],[role=slider]'))return;if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1);if(e.key==='Home')bookGo(0);if(e.key==='End')bookGo(pages.length-1)});
 let sw=null;const NOSW='button,a,input,select,textarea,label,[contenteditable],[draggable=true],canvas,svg,video,audio,iframe,.sim,.chip,.slot,.pick,.memo,.trace,.tooth,.opt,.quiz,.picks,.place,.order,.wbank,.wout,.say,.dash,[data-nosw],[role=slider]';
 book.addEventListener('pointerdown',e=>{sw=null;if(!e.isPrimary||e.button>0||e.pointerType==='mouse')return;if(e.target.closest(NOSW))return;sw={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId}});
 book.addEventListener('pointercancel',()=>{sw=null});
 addEventListener('scroll',()=>{sw=null},true);
 book.addEventListener('pointerup',e=>{if(!sw||e.pointerId!==sw.id)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y,dt=Date.now()-sw.t;sw=null;
  if(Math.abs(dx)<80||Math.abs(dy)>Math.abs(dx)*.5||dt>700)return;const sel=getSelection&&String(getSelection()||'');if(sel)return;if(document.querySelector('.dragging,.lift,.drag-ghost'))return;go(dx>0?1:-1)});
 let rt,lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{const w=innerWidth,h=innerHeight;if(w===lw&&Math.abs(h-lh)<160&&!document.fullscreenElement)return;lw=w;lh=h;clearTimeout(rt);rt=setTimeout(build,120)});
 build();
}

/* ---------- activities (delegated) ---------- */
document.addEventListener('click',e=>{const T=e.target;
 const say=T.closest('.say');if(say){e.stopPropagation();if(say.classList.contains('playing')){V.stop();return}V.play(say.dataset.id,say.dataset.say,say.dataset.voice,say,say.dataset.nar);return}
 const ay=T.closest('.ayah');if(ay){const box=ay.closest('.ayat');Q.play([+ay.dataset.n],n=>$$('.ayah',box).forEach(x=>x.classList.toggle('on',+x.dataset.n===n)),+(box.dataset.s||1));return}
 const qa=T.closest('[data-quran]');if(qa){const box=(qa.dataset.box&&document.getElementById(qa.dataset.box))||qa.closest('.pg').querySelector('.ayat');if(!box){toast('لا توجد آيات مرتبطة بهذا الزر');return}Q.play($$('.ayah',box).map(x=>+x.dataset.n),n=>$$('.ayah',box).forEach(x=>x.classList.toggle('on',+x.dataset.n===n||n===0)),+(box.dataset.s||1));return}
 const op=T.closest('.opt');if(op){if(op.dataset.ok){op.classList.add('ok');celebrate();PROG.done(op)}else{op.classList.add('no');wrong();setTimeout(()=>op.classList.remove('no'),700)}return}
 const pk=T.closest('.pick');if(pk){const box=pk.closest('.picks');pk.classList.remove('ok','no');void pk.offsetWidth;
  if(pk.dataset.ok){pk.classList.add('ok');beep(880,.15,'triangle');if($$('.pick[data-ok]',box).every(x=>x.classList.contains('ok'))){celebrate();PROG.done(pk)}}else{pk.classList.add('no');wrong();const w=pk.dataset.why;if(w)toast(w)}return}
 const ch=T.closest('.chip');if(ch&&!ch.classList.contains('used')){const box=ch.closest('.place');$$('.chip',box).forEach(x=>x.classList.toggle('sel',x===ch&&!x.classList.contains('sel')));beep(660,.08);$$('.slot:not(.filled)',box).forEach(s=>s.classList.add('hint'));setTimeout(()=>$$('.slot',box).forEach(s=>s.classList.remove('hint')),1700);return}
 const sl=T.closest('.slot');if(sl&&!sl.classList.contains('filled')){const box=sl.closest('.place'),c=$('.chip.sel',box);if(!c){toast('اختر بطاقة أولاً ثم ضعها في مكانها');return}
  if(c.dataset.k===sl.dataset.k){sl.textContent=c.textContent;sl.classList.add('filled');c.classList.remove('sel');c.classList.add('used');beep(880,.15,'triangle');
   if(!$$('.slot:not(.filled)',box).length){celebrate();PROG.done(sl)}}else{c.classList.add('no');wrong();setTimeout(()=>c.classList.remove('no'),600)}return}
 const rv=T.closest('.reveal');if(rv){const a=rv.nextElementSibling;a.classList.toggle('show');rv.textContent=a.classList.contains('show')?'إخفاء الإجابة':'اعرف الإجابة';return}
 const mw=T.closest('.memo span');if(mw){mw.classList.toggle('hide');return}
 const mb=T.closest('[data-memo]');if(mb){const m=mb.closest('.pg').querySelector('.memo');const sp=$$('span',m);const hid=sp.filter(s=>s.classList.contains('hide')).length;
  if(hid===sp.length){sp.forEach(s=>s.classList.remove('hide'));mb.textContent='أخفِ كلمة'}else{const v=sp.filter(s=>!s.classList.contains('hide'));v[Math.floor(Math.random()*v.length)].classList.add('hide');if(hid+1===sp.length)mb.textContent='أظهر الكل'}return}
 const tr=T.closest('.trace span');if(tr){const cs=['#c2185b','#1f7a8c','#f2a33a','#2e9e5b','#6a3fb5'];const i=(+tr.dataset.c||0)%cs.length;tr.style.color=cs[i];tr.dataset.c=i+1;beep(500+i*90,.1);
  const all=$$('span',tr.parentElement);if(all.every(s=>s.dataset.c)){celebrate(false);PROG.done(tr)}return}
 const pt=T.closest('.paint');if(pt){const box=pt.closest('.teethbox');$$('.paint',box).forEach(x=>x.classList.toggle('sel',x===pt));box.dataset.c=pt.dataset.c;return}
 const th=T.closest('.tooth');if(th){const box=th.closest('.teethbox');th.setAttribute('fill',box.dataset.c||'#e9c46a');beep(400,.06);return}
 const wd=T.closest('.order .chip');if(wd){}
});
/* word-order game */
document.addEventListener('click',e=>{const w=e.target.closest('.wbank .w');if(!w)return;const box=w.closest('.order'),out=$('.wout',box),words=box.dataset.ans.split('|'),k=$$('span',out).length;
 if(w.textContent.trim()===words[k]){const s=document.createElement('span');s.textContent=words[k]+' ';out.appendChild(s);w.classList.add('used');beep(880,.12,'triangle');if(k+1===words.length){celebrate();PROG.done(box)}}else{w.classList.add('no');wrong();setTimeout(()=>w.classList.remove('no'),600)}});

V.init();
/* ---------- FX: livelier activities (stars, mascot, hints, drag & drop, reward) ---------- */
(function(){if(!document.getElementById('pages'))return;
const AR=n=>n.toLocaleString('ar-EG');let last=null,streak=0,miss=0,wrongIn=new Map();
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
document.body.insertAdjacentHTML('beforeend','<div class="owl" id="owl" aria-hidden="true"><div class="ob" id="ob"></div><div class="oi">🦉</div></div><div class="reward" id="reward" role="dialog" aria-modal="true"></div>');
let ot;function owl(txt,mood){const o=$('#owl');$('#ob').textContent=txt;o.className='owl show '+(mood||'');clearTimeout(ot);ot=setTimeout(()=>o.className='owl',2600)}
function rect(el){const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}
function spark(el){if(!el)return;const p=rect(el);const s=document.createElement('div');s.className='spark';s.style.left=p.x+'px';s.style.top=p.y+'px';
 for(let i=0;i<8;i++){const b=document.createElement('b');b.style.setProperty('--a',i*45+'deg');s.appendChild(b)}document.body.appendChild(s);setTimeout(()=>s.remove(),700)}
function fly(el){const t=$('#prog');if(!el)return;const a=rect(el),b=t&&t.offsetParent?rect(t):{x:innerWidth-40,y:20};const s=document.createElement('div');s.className='flystar';s.textContent='⭐';
 s.style.left=a.x+'px';s.style.top=a.y+'px';document.body.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform=`translate(${b.x-a.x}px,${b.y-a.y}px) scale(.6)`;s.style.opacity='.2'}));
 setTimeout(()=>{s.remove();if(t){t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump')}},850)}
/* remember what was tapped, then react to the result */
document.addEventListener('click',e=>{last=e.target.closest('.opt,.pick,.slot,.chip,.wbank .w,.trace span');
 if(!last)return;const el=last;setTimeout(()=>{if(el.matches('.pick.ok,.slot.filled,.wbank .w.used'))spark(el)},0)},true);
const _c=celebrate;celebrate=function(say){_c(say);const el=last;spark(el);fly(el);streak++;
 const box=el&&el.closest('.quiz');if(box){$$('.opt',box).forEach(o=>{if(!o.dataset.ok)o.classList.add('dim')})}
 if(streak>=3&&streak%3===0)owl(`🔥 ${AR(streak)} إجاباتٍ صحيحةٍ متتالية!`,'happy');else owl(['أحسنت! ⭐','رائع! 👏','ممتاز! 🌟','بطل! 💪'][Math.floor(Math.random()*4)],'happy')};
const _w=wrong;wrong=function(){_w();streak=0;miss++;const el=last,act=el&&el.closest('[data-act]');if(!act)return;
 const n=(wrongIn.get(act)||0)+1;wrongIn.set(act,n);if(n<2)return;owl('سأساعدك قليلًا 💡','think');let h=null;
 if(act.matches('.quiz'))h=$('.opt[data-ok]',act);
 else if(act.matches('.picks'))h=$$('.pick[data-ok]:not(.ok)',act)[0];
 else if(act.matches('.place')){const c=$('.chip.sel',act)||el.closest('.chip');h=c&&$$('.slot:not(.filled)',act).find(s=>s.dataset.k===c.dataset.k)}
 else if(act.matches('.order')){const w=act.dataset.ans.split('|')[$$('.wout span',act).length];h=$$('.wbank .w:not(.used)',act).find(x=>x.textContent.trim()===w)}
 if(h){h.classList.remove('hintme');void h.offsetWidth;h.classList.add('hintme');setTimeout(()=>h.classList.remove('hintme'),2600)}};
/* lesson reward */
const _d=PROG.done.bind(PROG);PROG.done=function(el){const before=this.get().length;_d(el);const now=this.get().length;
 if(now>before&&now===this.total)setTimeout(reward,1300)};
function reward(){const st=miss<=2?3:miss<=6?2:1,stk=['🦁','🐬','🦋','🚀','🌈','🐢','🦜','🌟'][LID.length%8];
 const prev=+LS('dh_s_'+LID)||0;if(st>prev)LS('dh_s_'+LID,st);
 $('#reward').innerHTML=`<div class="rc"><div class="tro">🏆</div><h2>أنجزتَ كلَّ أنشطةِ الدرس!</h2><div class="rs">${[1,2,3].map(i=>`<span class="${i<=st?'on':''}" style="animation-delay:${.25*i}s">⭐</span>`).join('')}</div>
 <p>ربحتَ ملصقًا جديدًا</p><div class="stk">${stk}</div><div class="rb"><button class="tbtn" id="rAgain">↻ أعِدِ الأنشطة</button><button class="tbtn pri" id="rClose">متابعة</button></div></div>`;
 $('#reward').classList.add('show');_c(false);beep(1319,.4,'triangle',.1,.5);
 $('#rClose').onclick=()=>$('#reward').classList.remove('show');
 $('#rAgain').onclick=()=>{try{localStorage.removeItem('dh_p_'+LID)}catch(e){}location.reload()}}
/* drag & drop (tap still works) */
let dg=null,skip=null;
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.place .chip:not(.used),.wbank .w:not(.used)');if(!c||e.button>0)return;e.stopPropagation();dg={c,x:e.clientX,y:e.clientY,on:false}},true);
document.addEventListener('pointermove',e=>{if(!dg)return;if(!dg.on){if(Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<10)return;dg.on=true;
  if(dg.c.matches('.chip')&&!dg.c.classList.contains('sel'))dg.c.click();const g=dg.c.cloneNode(true);g.classList.add('ghost');g.classList.remove('sel');document.body.appendChild(g);dg.g=g;dg.c.classList.add('lift')}
 dg.g.style.left=e.clientX+'px';dg.g.style.top=e.clientY+'px';e.preventDefault();
 $$('.dropok').forEach(x=>x.classList.remove('dropok'));dg.g.hidden=true;const u=document.elementFromPoint(e.clientX,e.clientY);dg.g.hidden=false;
 const t=u&&(u.closest('.slot:not(.filled)')||u.closest('.wout'));if(t)t.classList.add('dropok')},{passive:false});
function endDrag(e){if(!dg)return;const d=dg;dg=null;if(!d.on)return;d.g.remove();d.c.classList.remove('lift');$$('.dropok').forEach(x=>x.classList.remove('dropok'));
 skip=d.c;setTimeout(()=>skip=null,350);const u=document.elementFromPoint(e.clientX,e.clientY);if(!u)return;last=d.c;
 if(d.c.matches('.chip')){const s=u.closest('.slot');if(s&&s.closest('.place')===d.c.closest('.place'))s.click()}
 else{const o=u.closest('.order');if(o&&o===d.c.closest('.order'))d.c.click()}}
document.addEventListener('pointerup',endDrag,true);document.addEventListener('pointercancel',e=>{if(dg&&dg.g)dg.g.remove();if(dg)dg.c.classList.remove('lift');dg=null},true);
document.addEventListener('click',e=>{if(skip&&e.target.closest('.chip,.w')===skip){e.stopPropagation();e.preventDefault()}},true);
})();

/* ---------- GAMES: varied end-of-lesson games built from the lesson's own content ---------- */
(function(){if(!document.getElementById('pages')||!$('#setOpen'))return;
const T=e=>e?e.textContent.replace(/[✓✗]/g,'').replace(/\s+/g,' ').trim():'';
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const AR=n=>(+n).toLocaleString('ar-EG');const EN=document.body.classList.contains('en')||document.documentElement.lang==='en';
const L=EN?{hub:'Lesson games',play:'Play',again:'Play again',more:'More games',close:'Close',tf:'Is this answer right?',yes:'Right',no:'Wrong',score:'Score',done:'Well done!',pick:'Tap the right balloon',mem:'Match each question with its answer',ord:'Put the words in order',catchh:'Catch the right ones only',chal:'Star challenge',left:'lives',time:'time'}
:{hub:'ألعاب الدرس',play:'العب',again:'العب مرة أخرى',more:'ألعاب أخرى',close:'إغلاق',tf:'هل هذه الإجابة صحيحة؟',yes:'صح',no:'خطأ',score:'النقاط',done:'أحسنت!',pick:'افقع البالون الصحيح',mem:'طابق كل سؤال مع جوابه',ord:'رتّب الكلمات لتكوّن جملة',catchh:'التقط الصحيح فقط',chal:'تحدّي النجوم',left:'محاولات',time:'الوقت'};
let BK=null;const GR=+((LID.match(/^g(\d+)/)||[])[1]||1),KID=GR<=4;
const MASC=['🦉','🐢','🐬','🦁'][(GR-1)%4];
function say(txt,mood){const m=$('#gmM');if(!m)return;$('.gmb2',m).textContent=txt;m.className='gmasc show '+(mood||'');clearTimeout(say.t);say.t=setTimeout(()=>m.className='gmasc',2200)}
function burst(el,set){if(!el||!KID)return;const r=el.getBoundingClientRect(),o=$('#gm').getBoundingClientRect();for(let k=0;k<10;k++){const s=document.createElement('i');s.className='gburst';s.textContent=(set||['⭐','✨','🎉','💫'])[k%4];s.style.left=(r.left-o.left+r.width/2)+'px';s.style.top=(r.top-o.top+r.height/2)+'px';s.style.setProperty('--dx',(Math.cos(k*0.63)*(70+Math.random()*50))+'px');s.style.setProperty('--dy',(Math.sin(k*0.63)*(70+Math.random()*50)-30)+'px');$('#gm').appendChild(s);setTimeout(()=>s.remove(),900)}
 const p=document.createElement('b');p.className='gplus';p.textContent='+1';p.style.left=(r.left-o.left+r.width/2)+'px';p.style.top=(r.top-o.top)+'px';$('#gm').appendChild(p);setTimeout(()=>p.remove(),900)}
function popSnd(){const c=ac();if(!c)return;const n=c.sampleRate*.12,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=c.createBufferSource();s.buffer=b;const gn=c.createGain();gn.gain.value=.5;s.connect(gn).connect(c.destination);s.start();beep(880,.08,'sine',.08,.02)}
let combo=0;
const CHEER=EN?['Great!','Super!','Awesome!','You got it!']:['رائع!','ممتاز!','أحسنت!','بطل!','يا سلام!'],TRY=EN?['Try again!','Almost!']:['حاول مرة أخرى 💪','اقتربت!','فكّر قليلًا 🤔'];
function hit(el){combo++;burst(el);if(combo>=3)say(`🔥 ${EN?'Combo':'سلسلة'} ×${AR(combo)}`,'happy');else say(CHEER[Math.random()*CHEER.length|0],'happy')}
function miss(el){combo=0;say(TRY[Math.random()*TRY.length|0],'sad')}
function countdown(box,go){if(!KID)return go();const o=document.createElement('div');o.className='gcount';box.appendChild(o);const seq=['٣','٢','١',EN?'Go!':'انطلق!'];let k=0;
 (function nx(){if(k>=seq.length){o.remove();return go()}o.textContent=seq[k];o.classList.remove('pulse');void o.offsetWidth;o.classList.add('pulse');beep(k<3?523:1047,k<3?.12:.3,'triangle',.12);k++;tm(nx,k<4?650:550)})()}
function bank(){if(BK)return BK;const qa=[],seen=new Set();
 $$('.quiz').forEach(z=>{const p=z.previousElementSibling,q=p&&/^(P|H3|H4)$/.test(p.tagName)?T(p):'';const os=[...z.querySelectorAll('.opt')],ok=os.find(o=>o.hasAttribute('data-ok'));
  if(!q||!ok||os.length<2||seen.has(q)||os.some(o=>o.querySelector('img')&&!T(o)))return;seen.add(q);qa.push({q,a:T(ok),w:os.filter(o=>o!==ok).map(T).filter(Boolean)})});
 const picks=[];$$('.picks').forEach(z=>{let h='',e=z.previousElementSibling;while(e&&!h){if(/^(P|H2|H3|H4)$/.test(e.tagName))h=T(e);e=e.previousElementSibling}
  const it=[...z.querySelectorAll('.pick')].map(x=>({t:T(x),ok:x.hasAttribute('data-ok')})).filter(x=>x.t&&x.t.length<40);if(h&&it.some(x=>x.ok)&&it.some(x=>!x.ok))picks.push({h,it})});
 const ord=$$('.order').map(o=>(o.dataset.ans||'').split('|').filter(Boolean)).filter(w=>w.length>=3&&w.length<=8);
 const voc=[...new Set($$('.vocab .vw').map(T))].filter(w=>{const n=(w.match(/\p{L}\p{M}*/gu)||[]).length;return n>=2&&n<=7&&!/\s/.test(w)});
 const pp=[],ps=new Set();$$('.chip.pic,.pick,.tcard').forEach(x=>{const im=x.querySelector('img'),t=T(x);if(im&&t&&t.length<=24&&!ps.has(t)){ps.add(t);pp.push({src:im.getAttribute('src'),t})}});
 return BK={qa,picks,ord,voc,pp}}
function games(){const b=bank(),G=[];const short=b.qa.filter(x=>x.q.length<=48&&x.a.length<=28);
 if(b.qa.length>=1)G.push({id:'bal',ic:'🎈',n:EN?'Balloon pop':'فرقعة البالونات',d:L.pick,run:balloons});
 if(b.qa.length>=1)G.push({id:'tf',ic:'⚡',n:EN?'Right or wrong?':'صح أم خطأ؟',d:EN?'Answer before time runs out':'أجب قبل أن ينتهي الوقت',run:truefalse});
 if(short.length>=3)G.push({id:'mem',ic:'🃏',n:EN?'Memory cards':'بطاقات الذاكرة',d:L.mem,run:memory});
 if(b.picks.length)G.push({id:'cat',ic:'🧺',n:EN?'Catch it!':'سلّة الصيد',d:L.catchh,run:catcher});
 if(b.ord.length)G.push({id:'ord',ic:'🧩',n:EN?'Sentence builder':'ركّب الجملة',d:L.ord,run:order});
  if(b.pp.length>=3)G.push({id:'pic',ic:'🖼️',n:EN?'Picture & word':'صورة وكلمة',d:EN?'Match each picture with its word':'طابق كل صورة مع كلمتها',run:picmem});
 if(b.voc.length>=2)G.push({id:'spell',ic:'🔤',n:EN?'Spell the word':'رتّب حروف الكلمة',d:EN?'Put the letters in order':'رتّب الحروف لتكوّن الكلمة',run:spell});
 if(b.qa.length>=2)G.push({id:'chal',ic:'🏆',n:L.chal,d:EN?'A mixed test with 3 lives':'اختبار منوّع بثلاث محاولات',run:challenge});
 return G}
/* ui shell */
document.body.insertAdjacentHTML('beforeend',`<div class="gm" id="gm" role="dialog" aria-modal="true" aria-labelledby="gmT"><div class="gbox"><div class="ghead"><b id="gmT">🎮 ${L.hub}</b><span class="gsc" id="gmS">⭐ ${AR(0)}</span><button class="gx" id="gmX" aria-label="${L.close}">✕</button></div><div class="gbody" id="gmB"></div><div class="gmasc" id="gmM"><span class="gmb2"></span><span class="gmi">${MASC}</span></div></div></div>`);
if(KID)$('#gm').classList.add('kid');
let TOT=0,timers=[];const clr=()=>{timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]};
const tm=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
function addPts(n){TOT+=n;const s=$('#gmS');s.textContent='⭐ '+AR(TOT);s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}
const good=()=>{[659,880].forEach((f,i)=>beep(f,.15,'triangle',.12,i*.08))},bad=()=>beep(196,.25,'square',.06);
function party(){[523,659,784,1047].forEach((f,i)=>beep(f,.25,'triangle',.12,i*.09));const s=$('#stars');if(!s)return;for(let i=0;i<40;i++){const e=document.createElement('i');e.style.cssText=`left:${Math.random()*100}%;top:${-5+Math.random()*25}%;background:${['#c2185b','#f2a33a','#1f7a8c','#2e9e5b','#f5d046'][i%5]};animation-delay:${Math.random()*.3}s`;s.appendChild(e);setTimeout(()=>e.remove(),1900)}}
function open(){clr();$('#gm').classList.add('show');hub()}
function close(){clr();$('#gm').classList.remove('show')}
$('#gmX').onclick=close;$('#gm').addEventListener('click',e=>{if(e.target.id==='gm')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#gm').classList.contains('show'))close()});
function hub(){clr();combo=0;const G=games();tm(()=>say(EN?'Pick a game!':'هيا نلعب! اختر لعبة 🎮','happy'),300);$('#gmB').innerHTML=`<p class="gint">${EN?'Pick a game and collect stars!':'اختر لعبة واجمع النجوم!'}</p><div class="ghub">${G.map(g=>`<button class="gcard" data-g="${g.id}" style="--d:${G.indexOf(g)*.07}s"><span class="gi">${g.ic}</span><b>${g.n}</b><small>${g.d}</small><em>${(()=>{const v=+(localStorage.getItem('dh_g_'+LID+'_'+g.id)||0);return v?'⭐'.repeat(v):''})()}</em></button>`).join('')}</div>`;
 $$('.gcard',$('#gmB')).forEach(c=>c.onclick=()=>{const g=G.find(x=>x.id===c.dataset.g);start(g)})}
function start(g){clr();const B=$('#gmB');B.innerHTML='';const box=document.createElement('div');box.className='gplay g-'+g.id;B.appendChild(box);
 combo=0;countdown(box,()=>g.run(box,(sc,mx)=>result(g,sc,mx)))}
function result(g,sc,mx){clr();const st=mx?(sc/mx>=.9?3:sc/mx>=.6?2:sc>0?1:0):1;try{const k='dh_g_'+LID+'_'+g.id;if(st>(+localStorage.getItem(k)||0))localStorage.setItem(k,st)}catch(e){}
 if(st>=2)party();if(st>=2&&KID){try{const k=Math.random()*3|0;V.play('praise-'+k,['أَحْسَنْتَ! بارَكَ اللهُ فيكَ','مُمْتازٌ! إِجابَةٌ صَحيحَةٌ','رائِعٌ! أَحْسَنْتَ'][k])}catch(e){}}say(st>=2?(EN?'You are a star!':'أنت نجم! 🌟'):(EN?'Good try!':'محاولة رائعة! 💪'),'happy');$('#gmB').innerHTML=`<div class="gres">${KID?'<div class="grays"></div>':''}<div class="gbig">${st>=2?'🏆':'💪'}</div><h3>${st>=2?L.done:(EN?'Nice try!':'محاولة جميلة!')}</h3><div class="grs">${[1,2,3].map(i=>`<span class="${i<=st?'on':''}" style="animation-delay:${.2*i}s">⭐</span>`).join('')}</div><p>${L.score}: ${AR(sc)} / ${AR(mx)}</p><div class="gbtns"><button class="tbtn pri" id="gAg">↻ ${L.again}</button><button class="tbtn" id="gMo">🎮 ${L.more}</button></div></div>`;
 $('#gAg').onclick=()=>start(g);$('#gMo').onclick=hub}
const head=(box,txt,prog)=>{const m=(prog||'').match(/^(\S+) \/ (\S+)$/);let tr='';
 if(m&&KID){const dg=s=>+s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));const i=dg(m[1]),n=dg(m[2]);tr=`<div class="gtrack"><div class="gpath">${Array.from({length:n},(_,k)=>k===i-1?`<i class="now">${MASC}</i>`:`<i class="${k<i-1?'done':''}">${k<i-1?'⭐':''}</i>`).join('')}</div><span class="gflag">🏁</span></div>`}
 box.insertAdjacentHTML('beforeend',`<div class="gtop">${tr||`<div class="gprog">${prog||''}</div>`}<div class="gq">${esc(txt)}</div></div>`)};
/* 1) balloons */
function balloons(box,done){const R=sh(bank().qa).slice(0,5);let i=0,sc=0;const C=['#e8590c','#1f7a8c','#c2185b','#2b8a3e','#7048e8','#f59f00'];
 function round(){box.innerHTML='';if(i>=R.length)return done(sc,R.length);const r=R[i];let first=true;head(box,r.q,AR(i+1)+' / '+AR(R.length));
  const sky=document.createElement('div');sky.className='sky';box.appendChild(sky);const os=sh([r.a,...r.w]);
  os.forEach((t,k)=>{const b=document.createElement('button');b.className='bal';b.style.setProperty('--c',C[(k+i)%C.length]);b.style.left=(8+k*(84/os.length))+'%';b.style.animationDelay=(-Math.random()*3)+'s';b.style.animationDuration=(7+Math.random()*2)+'s';b.innerHTML=`<span>${esc(t)}</span>`;
   b.onclick=()=>{if(t===r.a){b.classList.add('pop');popSnd();hit(b);good();if(first){sc++;addPts(1)}i++;tm(round,650)}else{first=false;b.classList.add('shake');bad();miss(b);tm(()=>b.classList.remove('shake'),500)}};sky.appendChild(b)});
  if(KID)sky.insertAdjacentHTML('afterbegin','<span class="sun">☀️</span><span class="cl c1">☁️</span><span class="cl c2">☁️</span><span class="bird">🐦</span>')}
 round()}
/* 2) true / false with timer */
function truefalse(box,done){const Q=bank().qa;const R=sh(Q).slice(0,Math.min(6,Q.length*2)).map(r=>{const t=Math.random()<.5||!r.w.length;return{q:r.q,s:t?r.a:sh(r.w)[0],t}});
 while(R.length<4&&Q.length){const r=sh(Q)[0];R.push({q:r.q,s:r.a,t:true})}
 let i=0,sc=0;function round(){clr();box.innerHTML='';if(i>=R.length)return done(sc,R.length);const r=R[i];head(box,r.q,AR(i+1)+' / '+AR(R.length));
  box.insertAdjacentHTML('beforeend',`<div class="tfs"><small>${L.tf}</small><div class="tfa">${esc(r.s)}</div></div><div class="tbar"><i></i></div><div class="tfb"><button class="tfy">✅ ${L.yes}</button><button class="tfn">❌ ${L.no}</button></div>`);
  const bar=$('.tbar i',box);requestAnimationFrame(()=>requestAnimationFrame(()=>{bar.style.transition='width 9s linear';bar.style.width='0%'}));
  let over=false;const fin=ok=>{if(over)return;over=true;clr();const a=$('.tfa',box);a.classList.add(ok?'ok':'no');if(ok){sc++;addPts(1);good();hit(a)}else{bad();miss(a);a.insertAdjacentHTML('afterend',`<div class="tfc">${r.t?'✅':'❌'} ${esc(r.t?(EN?'It was right':'كانت صحيحة'):(EN?'It was wrong':'كانت خاطئة'))}</div>`)}i++;tm(round,ok?700:1500)};
  $('.tfy',box).onclick=()=>fin(r.t);$('.tfn',box).onclick=()=>fin(!r.t);tm(()=>fin(false),9000)}
 round()}
/* 3) memory match */
function memory(box,done){const P=sh(bank().qa.filter(x=>x.q.length<=48&&x.a.length<=28)).slice(0,4);let cards=sh(P.flatMap((p,k)=>[{k,t:p.q,c:'q'},{k,t:p.a,c:'a'}]));
 head(box,L.mem,'');const g=document.createElement('div');g.className='mem';box.appendChild(g);let open=[],found=0,moves=0,lock=false;
 cards.forEach(c=>{const b=document.createElement('button');b.className='mc '+c.c;b.innerHTML=`<span class="back">${c.c==='q'?'❓':'💡'}</span><span class="face">${esc(c.t)}</span>`;
  b.onclick=()=>{if(lock||b.classList.contains('up'))return;b.classList.add('up');rustle&&rustle();open.push([b,c]);if(open.length<2)return;moves++;lock=true;const[[b1,c1],[b2,c2]]=open;open=[];
   if(c1.k===c2.k&&c1.c!==c2.c){tm(()=>{b1.classList.add('got');b2.classList.add('got');good();hit(b2);addPts(1);found++;lock=false;if(found===P.length)tm(()=>done(Math.max(1,P.length*2-Math.max(0,moves-P.length)),P.length*2),700)},350)}
   else{miss(b2);tm(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},950)}};g.appendChild(b)})}
/* 4) catcher */
function catcher(box,done){const pk=sh(bank().picks)[0];const items=pk.it;const need=items.filter(x=>x.ok).length;let got=0,miss=0,sc=0,n=0;
 head(box,pk.h,'');box.insertAdjacentHTML('beforeend',`<div class="chint">🧺 ${L.catchh} · <b class="cg">${AR(0)}</b> / ${AR(need)}</div><div class="field">${KID?'<span class="grass"></span><span class="basket">🧺</span>':''}</div>`);const f=$('.field',box);const caught=new Set();
 function drop(){if(got>=need)return;const pool=items.filter(x=>!x.ok||!caught.has(x.t));const it=pool[Math.random()*pool.length|0];const d=document.createElement('button');d.className='fall';d.textContent=it.t;d.style.left=(5+Math.random()*70)+'%';d.style.animationDuration=(5.5+Math.random()*1.5)+'s';
  d.onclick=()=>{if(d.dataset.x)return;d.dataset.x=1;if(it.ok&&!caught.has(it.t)){caught.add(it.t);got++;sc++;addPts(1);good();hit(d);d.classList.add('yes');$('.cg',box).textContent=AR(got);if(got>=need)tm(()=>done(Math.max(0,sc-miss),need),800)}else if(!it.ok){miss++;bad();say(TRY[0],'sad');combo=0;d.classList.add('nope')}else d.classList.add('yes');tm(()=>d.remove(),400)};
  d.addEventListener('animationend',()=>d.remove());f.appendChild(d);n++;tm(drop,1100)}
 drop()}
/* 5) sentence builder */
function order(box,done){const R=sh(bank().ord).slice(0,3);let i=0,sc=0;
 function round(){box.innerHTML='';if(i>=R.length)return done(sc,R.length);const w=R[i];let pos=0,first=true;head(box,L.ord,AR(i+1)+' / '+AR(R.length));
  box.insertAdjacentHTML('beforeend',`<div class="sline"></div><div class="sbank"></div>`);const line=$('.sline',box),bk=$('.sbank',box);
  sh(w.map((t,k)=>({t,k}))).forEach(o=>{const b=document.createElement('button');b.className='sw';b.textContent=o.t;b.onclick=()=>{if(o.t===w[pos]){pos++;b.classList.add('used');line.insertAdjacentHTML('beforeend',`<span>${esc(o.t)}</span>`);good();if(pos===w.length){if(first){sc++;addPts(1)}line.classList.add('ok');hit(line);i++;tm(round,1000)}}else{first=false;bad();b.classList.add('shake');tm(()=>b.classList.remove('shake'),500)}};bk.appendChild(b)})}
 round()}
/* 7) picture & word memory */
function picmem(box,done){const P=sh(bank().pp).slice(0,4);const cards=sh(P.flatMap((p,k)=>[{k,c:'q',h:`<img src="${esc(p.src)}" alt="">`},{k,c:'a',h:esc(p.t)}]));
 head(box,EN?'Match each picture with its word':'طابق كل صورة مع كلمتها','');const g=document.createElement('div');g.className='mem pm';box.appendChild(g);let op=[],found=0,moves=0,lock=false;
 cards.forEach(c=>{const b=document.createElement('button');b.className='mc '+c.c;b.innerHTML=`<span class="back">${c.c==='q'?'🖼️':'🔤'}</span><span class="face">${c.h}</span>`;
  b.onclick=()=>{if(lock||b.classList.contains('up'))return;b.classList.add('up');op.push([b,c]);if(op.length<2)return;moves++;lock=true;const[[b1,c1],[b2,c2]]=op;op=[];
   if(c1.k===c2.k&&c1.c!==c2.c){tm(()=>{b1.classList.add('got');b2.classList.add('got');good();hit(b2);addPts(1);found++;lock=false;if(found===P.length)tm(()=>done(Math.max(1,P.length*2-Math.max(0,moves-P.length)),P.length*2),700)},350)}
   else tm(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},950)};g.appendChild(b)})}
/* 8) spell the word */
function spell(box,done){const R=sh(bank().voc).slice(0,4);let i=0,sc=0;
 function round(){box.innerHTML='';if(i>=R.length)return done(sc,R.length);const w=R[i],ls=w.match(/\p{L}\p{M}*/gu);let pos=0,first=true;
  head(box,EN?'Put the letters in order':'رتّب الحروف لتكوّن الكلمة',AR(i+1)+' / '+AR(R.length));
  box.insertAdjacentHTML('beforeend',`<div class="sline sp" dir="${/[a-z]/i.test(w)?'ltr':'rtl'}">${ls.map(()=>'<i>_</i>').join('')}</div><div class="sbank"></div><div class="sphint">💡 ${EN?'Hint':'تلميح'}: <b>${esc(ls[0])}</b>…</div>`);const line=$('.sline',box),bk=$('.sbank',box);
  let order=sh(ls.map((t,k)=>({t,k})));if(ls.length>1&&order.every((o,k)=>o.k===k))order=order.reverse();
  order.forEach(o=>{const b=document.createElement('button');b.className='sw lt';b.textContent=o.t;b.onclick=()=>{if(o.t===ls[pos]){line.children[pos].textContent=o.t;line.children[pos].classList.add('on');pos++;b.classList.add('used');good();if(pos===ls.length){if(first){sc++;addPts(1)}line.classList.add('ok');hit(line);line.insertAdjacentHTML('afterend',`<div class="spw">${esc(w)}</div>`);i++;tm(round,1300)}}else{first=false;bad();miss(b);b.classList.add('shake');tm(()=>b.classList.remove('shake'),500)}};bk.appendChild(b)})}
 round()}
/* 6) star challenge: mixed MCQ / true-false / missing-answer, 3 lives */
function challenge(box,done){const Q=sh(bank().qa).slice(0,8);let i=0,sc=0,lives=3;const kinds=['mcq','tf','mcq','gap'];
 function hearts(){return '❤️'.repeat(lives)+'🤍'.repeat(3-lives)}
 function round(){box.innerHTML='';if(i>=Q.length||lives<=0)return done(sc,Q.length);const r=Q[i],k=kinds[i%kinds.length];
  box.insertAdjacentHTML('beforeend',`<div class="chh"><span>${hearts()}</span><span>${AR(i+1)} / ${AR(Q.length)}</span></div>`);head(box,r.q,'');
  const res=(ok,el)=>{if(ok){sc++;addPts(2);good();hit(el||box)}else{lives--;bad();miss();$('.chh span',box).textContent=hearts()}box.querySelectorAll('button').forEach(b=>b.disabled=true);i++;tm(round,ok?800:1600)};
  if(k==='tf'&&r.w.length){const t=Math.random()<.5,s=t?r.a:sh(r.w)[0];box.insertAdjacentHTML('beforeend',`<div class="tfs"><small>${L.tf}</small><div class="tfa">${esc(s)}</div></div><div class="tfb"><button class="tfy">✅ ${L.yes}</button><button class="tfn">❌ ${L.no}</button></div>`);
   $('.tfy',box).onclick=()=>{$('.tfa',box).classList.add(t?'ok':'no');res(t)};$('.tfn',box).onclick=()=>{$('.tfa',box).classList.add(!t?'ok':'no');res(!t)};return}
  const os=sh([r.a,...r.w]);box.insertAdjacentHTML('beforeend',(k==='gap'?`<div class="gap">${EN?'Choose the missing answer':'اختر الجواب المناسب للفراغ'}: <b>…</b></div>`:'')+`<div class="cops">${os.map(t=>`<button class="cop">${esc(t)}</button>`).join('')}</div>`);
  $$('.cop',box).forEach(b=>b.onclick=()=>{const ok=b.textContent===r.a;b.classList.add(ok?'ok':'no');if(!ok)$$('.cop',box).find(x=>x.textContent===r.a).classList.add('ok');if(k==='gap'){const g=$('.gap b',box);g.textContent=r.a}res(ok,b)})}
 round()}
/* entry points: toolbar button + reward screen */
if(games().length){
 new MutationObserver(()=>{const rc=$('#reward .rb');if(rc&&!$('#rGames')){rc.insertAdjacentHTML('afterbegin',`<button class="tbtn pri gpl" id="rGames">🎮 ${L.hub}</button>`);$('#rGames').onclick=()=>{$('#reward').classList.remove('show');open()}}}).observe($('#reward')||document.body,{childList:true,subtree:true});
 window.openGames=open;window.playGame=id=>{const g=games().find(x=>x.id===id)||games()[0];$('#gm').classList.add('show');start(g)}}
})();
/* ---------- LIVE: living book images (depth tilt, light, tap reaction, ambient scene effects) ---------- */
(function(){if(!document.getElementById('pages'))return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FX=[ // keyword -> effect
 [/بحر|البحار|شاطئ|سمك|موج|sea|fish|beach/i,'sea'],[/ليل|غاسق|نجوم|night|star/i,'night'],[/مطر|عاصف|سفين|rain|storm|ship/i,'rain'],
 [/طيور|الطيور|عصفور|طائر|bird/i,'birds'],[/شجر|نخل|حديق|مراع|عشب|زرع|نبات|tree|garden|plant|grass/i,'leaves'],
 [/صبح|الفلق|شمس|sun|morning/i,'sun'],[/صحراء|بادية|رمل|desert|sand/i,'dust'],[/زهر|ورد|flower/i,'petals'],[/نار|fire/i,'fire'],[/ماء|صنبور|water/i,'drops']];
const pick=t=>{for(const[r,f]of FX)if(r.test(t))return f;return ''};
const SKIP='button,.pick,.chip,.opt,.slot,.tab,.mc,.bal,.fall,.gm,.ghost,a,.trace,.wbank,.qimg';
const items=[];
function make(img){if(img.dataset.live||img.closest(SKIP))return;img.dataset.live=1;
 const ctx=(img.alt||'')+' '+(img.getAttribute('src')||'')+' '+((img.closest('section')||{}).dataset||{}).title;
 const fx=pick(ctx);const o=document.createElement('span');o.className='lv'+(fx?' lv-'+fx:'');o.setAttribute('aria-hidden','true');
 const n={sea:7,night:9,rain:14,birds:3,leaves:6,sun:1,dust:8,petals:6,fire:5,drops:5}[fx]||0;
 for(let i=0;i<n;i++){const p=document.createElement('i');p.style.setProperty('--x',(Math.random()*100).toFixed(1)+'%');p.style.setProperty('--y',(Math.random()*100).toFixed(1)+'%');
  p.style.setProperty('--d',(Math.random()*-8).toFixed(2)+'s');p.style.setProperty('--s',(.7+Math.random()*.7).toFixed(2));
  p.textContent={birds:'🕊️',leaves:['🍃','🍂'][i%2],petals:'🌸'}[fx]||'';o.appendChild(p)}
 o.insertAdjacentHTML('beforeend','<b class="lv-sheen"></b>');
 img.after(o);img.classList.add('lvimg');items.push({img,o});
 img.addEventListener('pointermove',e=>{if(RM)return;const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  const t=`perspective(700px) rotateY(${(x*8).toFixed(2)}deg) rotateX(${(-y*8).toFixed(2)}deg) scale(1.02)`;img.style.transform=t;o.style.transform=t;o.style.setProperty('--mx',(x+.5)*100+'%');o.style.setProperty('--my',(y+.5)*100+'%');o.classList.add('hov')});
 img.addEventListener('pointerleave',()=>{img.style.transform='';o.style.transform='';o.classList.remove('hov')});
 img.addEventListener('click',e=>{img.classList.remove('lvtap');void img.offsetWidth;img.classList.add('lvtap');
  try{beep(660,.08,'sine',.07);beep(990,.1,'sine',.05,.07)}catch(_){}
  const r=img.getBoundingClientRect();for(let k=0;k<8;k++){const s=document.createElement('i');s.className='lvspark';s.textContent=['✨','⭐','💫'][k%3];
   s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.setProperty('--dx',Math.cos(k*.8)*60+'px');s.style.setProperty('--dy',Math.sin(k*.8)*60-20+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}});
}
function place(){for(const{img,o}of items){const leaf=img.closest('.leaf');const vis=!leaf||!leaf.hasAttribute('inert');
  if(!vis||!img.offsetWidth){o.style.display='none';continue}o.style.display='';
  o.style.left=img.offsetLeft+'px';o.style.top=img.offsetTop+'px';o.style.width=img.offsetWidth+'px';o.style.height=img.offsetHeight+'px';
  const cs=getComputedStyle(img);o.style.borderRadius=cs.borderRadius}}
function scan(){$$('.pg img').forEach(i=>{if(i.complete&&i.naturalWidth)make(i);else i.addEventListener('load',()=>{make(i);place()},{once:true})});place()}
setTimeout(scan,400);setInterval(()=>{scan()},1200);addEventListener('resize',place);
})();
/* expose a few helpers to feat.js */
window.MK={PROG,V,toast,beep,LID,get celebrate(){return celebrate},get wrong(){return wrong}};
}
/* ---------- FEAT: profile, unit tests, concept maps, glossary (feat.js + feat.css) ---------- */
if(!window.__VM&&!window.__NOFEAT){try{const b=window.BASE||'',d=document,l=d.createElement('link');l.rel='stylesheet';l.href=b+'feat.css';d.head.appendChild(l);const s=d.createElement('script');s.src=b+'feat.js';d.body.appendChild(s)}catch(e){}}

/* «مكتبتي التفاعلية» — وضع الدرس وحده (للطالب القادم من منصة نور)
   عند فتح درس بالعنوان مع ?noor=1 يظهر الدرس وحده بلا تنقّل في المكتبة. */
(function () {
  'use strict';
  var KEY = 'mkNoorLesson';
  var LESSON = /^\/maktabati\/g\d+\/[^\/]+\.html$/;
  var here = location.pathname;
  var asked = /(?:^|[?&])noor=1(?:&|$)/.test(location.search);
  var locked = null;
  try { locked = sessionStorage.getItem(KEY); } catch (e) {}

  if (asked && LESSON.test(here)) {
    locked = here;
    try { sessionStorage.setItem(KEY, here); } catch (e) {}
  } else if (locked && here !== locked && /^\/maktabati\//.test(here)) {
    location.replace(locked + '?noor=1');
    return;
  }
  if (!locked || here !== locked) return;
  if (!asked) { try { history.replaceState(history.state, '', here + '?noor=1' + location.hash); } catch (e) {} }

  document.documentElement.classList.add('mk-noor');
  var css = document.createElement('style');
  css.textContent =
    'html.mk-noor header.top .nav,html.mk-noor header.top .crumbs,html.mk-noor #fMe,html.mk-noor .mk-noor-off{display:none!important}' +
    'html.mk-noor header.top a.brand{pointer-events:none;cursor:default}';
  (document.head || document.documentElement).appendChild(css);

  function away(a) {
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || /^(javascript|blob|data|mailto|tel):/i.test(h)) return false;
    var u;
    try { u = new URL(h, location.href); } catch (e) { return false; }
    return u.origin === location.origin && u.pathname !== here;
  }
  function hide() {
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (a.closest('header.top') && a.classList.contains('brand')) { a.removeAttribute('href'); return; }
      if (away(a)) { a.classList.add('mk-noor-off'); a.setAttribute('aria-hidden', 'true'); a.setAttribute('tabindex', '-1'); }
    });
  }
  function watch() {
    hide();
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(hide, 60); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (a && away(a)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);
})();
