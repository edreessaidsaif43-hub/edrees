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
${window.DL?`<a class="tbtn dl" href="${esc(window.DL)}" ${window.DLEXT?'target="_blank" rel="noopener"':`download="${esc(window.DLNAME||'درس.html')}"`}>${ICON.dl}<span class="lb">${esc(window.DLLABEL||'تحميل الدرس')}</span></a>`:''}
${window.DL?(window.EXTRA?`<a class="tbtn extra" href="${esc(window.EXTRA.href)}">${esc(window.EXTRA.label)}</a>`:'<span class="tbtn-slot" aria-hidden="true"></span>'):''}
<button class="tbtn" id="setOpen" aria-label="إعدادات الصوت">${ICON.gear}<span class="lb">الأصوات</span></button></nav>`;
document.body.insertAdjacentHTML('beforeend',`
<div class="modal" id="setM" role="dialog" aria-modal="true" aria-labelledby="setT"><div class="sheet">
<h2 id="setT">الأصوات</h2>
<p class="note">تُقرأ الدروس بأصوات مولّدة من Google AI Studio بعد إضافتها إلى مجلد audio، وإلى أن تُضاف يقرأ صوت الجهاز.</p>
<label for="sIn">مصدر الصوت</label><select id="sIn"><option value="auto">ملفات Google AI Studio، ثم صوت الجهاز</option><option value="browser">صوت الجهاز فقط</option></select>
<label for="qIn">ملف تلاوة (اختياري)</label><input id="qIn" type="file" accept="audio/*">
<p class="note">آيات القرآن تُتلى بصوت قارئ (الحصري) ولا تُقرأ بصوت آلي. إن لم تعمل التلاوة هنا فارفع ملف تلاوة السورة.</p>
<span class="status" id="vStat"></span>
<div class="acts"><button class="btn" id="vSave">حفظ</button><button class="btn ora" id="vTest">تجربة الصوت</button><button class="btn mag" id="vClose">إغلاق</button></div>
</div></div><div class="toast" id="toast" role="status"></div><div class="stars" id="stars"></div>`);
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3800)}
window.toast=toast;
/* ---------- sounds ---------- */
let AC;function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC}catch(e){return null}}
function beep(f,d=.15,type='sine',v=.15,at=0){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime+at);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+at+d);o.connect(g).connect(c.destination);o.start(c.currentTime+at);o.stop(c.currentTime+at+d)}
function rustle(){const c=ac();if(!c)return;const n=c.sampleRate*.35,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)**2*.25;const s=c.createBufferSource(),f=c.createBiquadFilter();f.type='highpass';f.frequency.value=1200;s.buffer=b;s.connect(f).connect(c.destination);s.start()}
function celebrate(say=true){[523,659,784,1047].forEach((f,i)=>beep(f,.25,'triangle',.12,i*.09));const s=$('#stars');for(let i=0;i<40;i++){const e=document.createElement('i');e.style.cssText=`left:${Math.random()*100}%;top:${-5+Math.random()*25}%;background:${['#c2185b','#f2a33a','#1f7a8c','#2e9e5b','#f5d046'][i%5]};animation-delay:${Math.random()*.3}s`;s.appendChild(e);setTimeout(()=>e.remove(),1900)}
 if(say){const p=['أَحْسَنْتَ! بارَكَ اللهُ فيكَ','مُمْتازٌ! إِجابَةٌ صَحيحَةٌ','رائِعٌ! أَحْسَنْتَ'];const i=Math.floor(Math.random()*3);V.play('praise-'+i,p[i])}}
let wn=0;function wrong(){beep(220,.25,'square',.06);if(++wn%2===1)toast(['حاوِلْ مَرَّةً أُخْرى، أَنْتَ قادِرٌ!','فَكِّرْ قَليلًا ثُمَّ جَرِّبْ مِنْ جَديدٍ','اقْتَرَبْتَ! حاوِلْ ثانِيَةً'][Math.floor(wn/2)%3])}

/* ---------- voices: AI Studio files, then device speech ---------- */
const V={manifest:{},audio:new Audio(),btn:null,
 async init(){if(window.__VM){this.manifest=window.__VM;this.inline=true;return}try{const r=await fetch(B+'manifest.json',{cache:'no-cache'});if(r.ok)this.manifest=await r.json()}catch(e){}},
 stop(){this.audio.pause();try{speechSynthesis.cancel()}catch(e){}if(this.btn)this.btn.classList.remove('playing');this.btn=null},
 mark(b){this.stop();this.btn=b;if(b)b.classList.add('playing')},
 done(){if(this.btn)this.btn.classList.remove('playing');this.btn=null},
 playUrl(u){return new Promise((res,rej)=>{const a=this.audio;a.src=u;a.onended=()=>{this.done();res()};a.onerror=()=>rej(new Error('audio'));a.play().catch(rej)})},
 async play(id,text,voice,btn){this.mark(btn);
  if(store.get('src','auto')==='auto'&&this.manifest[id]){try{return await this.playUrl(this.inline?this.manifest[id]:B+this.manifest[id])}catch(e){}}
  return this.speak(text,voice)},
 speak(text,voice){return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=.85;
  const vs=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('ar'));if(vs.length)u.voice=vs[0];else toast('لا يوجد صوت عربي مثبّت على هذا الجهاز');
  if(['Charon','Orus','Fenrir'].includes(voice))u.pitch=.6;else if(['Puck','Leda'].includes(voice))u.pitch=1.4;
  u.onend=u.onerror=()=>{this.done();res()};speechSynthesis.speak(u)}catch(e){this.done();res()}})}};
/* Quran recitation — real reciter, never TTS */
let qFile=null;const pad=n=>String(n).padStart(3,'0');
const Q={async play(list,onAyah,S=1){V.stop();
 if(qFile&&list.length>1){onAyah&&onAyah(0);try{await V.playUrl(qFile)}catch(e){}onAyah&&onAyah(-1);return}
 for(const n of list){onAyah&&onAyah(n);const srcs=[];if(V.manifest.quran)srcs.push(B+`audio/common/quran-${pad(S)}${pad(n)}.mp3`);srcs.push(`https://everyayah.com/data/Husary_128kbps/${pad(S)}${pad(n)}.mp3`);
  let ok=false;for(const s of srcs){try{await V.playUrl(s);ok=true;break}catch(e){}}
  if(!ok){toast('التلاوة لا تعمل في هذه المعاينة. ارفع ملف التلاوة من زر «الأصوات» أو افتح الموقع من استضافتك.');break}}
 onAyah&&onAyah(-1)}};

/* settings modal */
const M=$('#setM');function stat(){const n=Object.keys(V.manifest||{}).filter(k=>k!=='quran').length;$('#vStat').textContent=n?`${n.toLocaleString('ar-EG')} مقطعاً صوتياً جاهزاً من Google AI Studio`:'لم تُضف ملفات الأصوات بعد — يُستخدم صوت الجهاز'}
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
  e.setAttribute('aria-label',`أنجزت ${n} من ${this.total} أنشطة`);$$('[data-act]').forEach(a=>a.classList.toggle('actdone',this.get().includes(+a.dataset.act)))}};
if(window.DL||window.CRUMBS&&location.pathname.match(/g\d+-/)){try{localStorage.setItem('dh_last',JSON.stringify({u:(p=>{const s=p.split('/'),n=s.pop().replace('-offline',''),d=s.pop()||'';return(/^g\d+$/.test(d)?d+'/':'')+n})(location.pathname),t:document.title,at:Date.now()}))}catch(e){}}

/* ---------- 3D book ---------- */
const tpl=$('#pages'),book=$('#book');
if(tpl){
 $$('.say',tpl.content).forEach(b=>{if(!b.innerHTML.trim())b.innerHTML=ICON.say;b.setAttribute('aria-label','استمع')});
 $$('.memo',tpl.content).forEach(m=>{m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')});
 $$('.trace',tpl.content).forEach(m=>{m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')});
 $$('.quiz,.place,.picks,.order,.trace',tpl.content).forEach((a,i)=>a.dataset.act=i);
 PROG.total=$$('[data-act]',tpl.content).length;
 const pages=[...tpl.content.children].filter(e=>e.tagName==='SECTION');let leaves=[],t=0,mode='',pw=0,ph=0;
 const ctrl=$('#ctrl'),toc=$('#toc');
 ctrl.innerHTML=(PROG.total?`<span class="prog" id="prog" title="الأنشطة المنجزة"></span>`:'')+`<button class="fl" id="bPrev" aria-label="الصفحة السابقة">${ICON.prev}</button><span class="pageinfo" id="pInfo"></span><button class="fl" id="bNext" aria-label="الصفحة التالية">${ICON.next}</button><button class="fl sm" id="bFull" aria-label="ملء الشاشة" title="ملء الشاشة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
 $('#bFull').onclick=()=>{const d=document;try{if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen().catch(()=>toast('ملء الشاشة غير متاح هنا'))}catch(e){toast('ملء الشاشة غير متاح هنا')}};
 addEventListener('fullscreenchange',()=>setTimeout(()=>{mode='';build()},150));
 toc.innerHTML=pages.map((p,i)=>p.dataset.title?`<button data-go="${i}">${p.dataset.title}</button>`:'').join('');
 function face(i,side){const f=document.createElement('div');f.className='face '+side;const p=pages[i];
  if(p){const c=p.cloneNode(true);c.classList.add('pg');f.appendChild(c);if(p.classList.contains('cover'))f.classList.add('cover');if(p.classList.contains('backc'))f.classList.add('backc');
   if(!p.classList.contains('cover')){const n=document.createElement('div');n.className='pnum';n.textContent=(i).toLocaleString('ar-EG');f.appendChild(n)}}
  else f.innerHTML='<div class="pg"></div>';return f}
 function size(){$$('.face .pg',book).forEach(p=>delete p.dataset.fit);setTimeout(more,60);const tH=top.offsetHeight,avW=Math.min(innerWidth-16,1500),avH=Math.max(380,innerHeight-tH-ctrl.offsetHeight-toc.offsetHeight-48),r=.74;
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
 function render(silent){leaves.forEach((l,i)=>{const on=i<t;l.classList.toggle('turned',on);l.style.zIndex=on?i+1:leaves.length-i+1;l.inert=mode==='single'?i!==t:!(i===t||i===t-1)});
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
 addEventListener('keydown',e=>{if(M.classList.contains('open'))return;if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1);if(e.key==='Home')bookGo(0);if(e.key==='End')bookGo(pages.length-1)});
 let sx=null;book.addEventListener('pointerdown',e=>{sx=e.target.closest('button,a,input,select,.chip,.slot,.pick,.memo,.trace,.tooth')?null:e.clientX});
 book.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50)go(dx>0?1:-1)});
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,120)});
 build();
}

/* ---------- activities (delegated) ---------- */
document.addEventListener('click',e=>{const T=e.target;
 const say=T.closest('.say');if(say){e.stopPropagation();if(say.classList.contains('playing')){V.stop();return}V.play(say.dataset.id,say.dataset.say,say.dataset.voice,say);return}
 const ay=T.closest('.ayah');if(ay){const box=ay.closest('.ayat');Q.play([+ay.dataset.n],n=>$$('.ayah',box).forEach(x=>x.classList.toggle('on',+x.dataset.n===n)),+(box.dataset.s||1));return}
 const qa=T.closest('[data-quran]');if(qa){const box=qa.closest('.pg').querySelector('.ayat');Q.play($$('.ayah',box).map(x=>+x.dataset.n),n=>$$('.ayah',box).forEach(x=>x.classList.toggle('on',+x.dataset.n===n||n===0)),+(box.dataset.s||1));return}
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

}
