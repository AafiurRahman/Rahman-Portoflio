/* Page behaviour. Content lives in data.js; edit text there. */
const $=(s,e=document)=>e.querySelector(s),sl=ms=>new Promise(r=>setTimeout(r,ms)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));

$('#logo').innerHTML=[...'Aafi.'].map((c,i)=>`<span style="transition-delay:${i*70}ms">${c}</span>`).join('');

$('#big').innerHTML=[...'Aafi Barek'].map(c=>c==' '?' ':`<span class="L">${c}</span>`).join('');

$('#top').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})};


/* data + grids */

/* Selected work: intro + screenshot gallery (content in data.js: PROJECT) */
(function(){
  const p=PROJECT,s=p.shots;
  const fig=(x,k)=>'<figure class="rv"><div class="shot" data-l="Screenshot / Terminal" style="aspect-ratio:'+x[3]+'"><img src="'+x[0]+'" alt="'+x[2]+'" onerror="this.closest(\'figure\').style.display=\'none\'"></div><figcaption><b>0'+(k+1)+'</b><span><strong>'+x[4]+'</strong>'+x[1]+'</span></figcaption></figure>';
  $('#nx').innerHTML='<div class="nh rv"><div><h3>'+p.title+'</h3><small>'+p.meta+'</small></div><div><p>'+p.text+'</p><div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><a class="pill p-dark" href="'+p.url+'" target="_blank" rel="noopener">Open live terminal \u2197</a></div></div>'
    +fig(s[0],0)
    +'<div class="pr" style="grid-template-columns:'+s[1][3]+'fr '+s[2][3]+'fr">'+fig(s[1],1)+fig(s[2],2)+'</div>'
    +fig(s[3],3);
})();

/* Service card artwork: optional photo or hover-to-play video (see SERVICES in data.js) */
function media(m){
  if(!m)return '';
  const pos=' style="object-position:'+(m.pos||'center')+'"';
  return m.video?'<video src="'+m.video+'" poster="'+m.poster+'" muted loop playsinline preload="metadata"'+pos+'></video>':'<img src="'+m.img+'" alt=""'+pos+'>';
}
$('#gs').innerHTML=SERVICES.map(s=>`<div class="sv rv" data-l="Service / ${s[0]}"><div class="art ${s[3]}">${media(s[4])}</div><div class="tx"><h3>${s[0]}</h3><p>${s[1]}</p><span class="tl">${s[2]}</span></div></div>`).join('');

$('#gj').innerHTML=JOURNAL.map(j=>`<a href="${j[4]||'#'}" target="_blank" rel="noopener" class="card rv"><div class="cv" data-l="Article / Cover"><div class="${j[3]}">${media(j[5])}</div></div><small class="mut" style="display:block;margin-top:16px">${j[0]}</small><h3 style="font-size:21px;margin:6px 0 8px"><span class="ul">${j[1]}</span></h3><p>${j[2]}</p></a>`).join('');

$('#steps').insertAdjacentHTML('beforeend',PROCESS.map(p=>`<div class="st rv"><div class="t"><small>${p[0]}</small><h3>${p[1]}</h3><p>${p[2]}</p></div><div class="im ${p[3]}">${media(p[4])}</div></div>`).join('')+[0,1,2].map(i=>`<span class="ot" id="ot${i}">On click</span>`).join(''));


/* Resume card: title, request button and the two resume pages (content in data.js: RESUME) */
(function(){
  const r=RESUME;
  $('#rs').innerHTML='<div class="rl rv"><h3>'+r.title+'</h3><a class="pill p-dark" href="mailto:'+CONTACT.email+'" data-mail="resume">Request my resume</a></div>'
    +'<div class="stack rv">'+r.pages.map((p,i)=>'<div class="paper" data-l="Document / Resume p.'+(i+1)+'"><img src="'+p+'" alt="Resume of Aafi Ur Rahman Barek, page '+(i+1)+'" draggable="false"></div>').join('')+'</div>';
})();

/* shared selection frame */

function frame(grid,sel){const f=document.createElement('div');f.className='sel';f.innerHTML='<i></i><i></i><i></i><i></i><em></em><u></u>';grid.appendChild(f);
 grid.querySelectorAll(sel).forEach(t=>t.addEventListener('mouseenter',()=>{const g=grid.getBoundingClientRect(),r=t.getBoundingClientRect();
  Object.assign(f.style,{left:r.left-g.left+'px',top:r.top-g.top+'px',width:r.width+'px',height:r.height+'px'});
  $('em',f).textContent=t.dataset.l;$('u',f).textContent=Math.round(r.width)+' × '+Math.round(r.height);f.classList.add('on')}));
 grid.addEventListener('mouseleave',()=>f.classList.remove('on'))}
frame($('#nx'),'.shot');
frame($('#gs'),'.sv');
/* Service cards with a video: play only while the pointer is over the card */
document.querySelectorAll('.sv video').forEach(v=>{
  const card=v.closest('.sv');
  card.addEventListener('mouseenter',()=>v.play().catch(()=>{}));
  card.addEventListener('mouseleave',()=>v.pause());
});
/* Touch screens have no hover: play the card video while it is on screen */
if(matchMedia('(hover:none)').matches){
  const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=$('video',e.target);e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.5});
  document.querySelectorAll('.sv video').forEach(v=>vo.observe(v.closest('.sv')));
}
frame($('#gj'),'.cv');
frame($('#rs'),'.paper');

const ps=$('#ps');
$('.polw').addEventListener('mouseenter',()=>{ps.classList.add('on');Object.assign(ps.style,{left:0,top:0,width:'100%',height:'100%'})});

$('.polw').addEventListener('mouseleave',()=>ps.classList.remove('on'));

/* reveal */

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});

document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});

/* hero typing */

(async()=>{const r=$('#role'),R=ROLES;let i=0;
 for(;;){const w=R[i++%4];r.textContent='';r.classList.remove('sel');for(const c of w){r.textContent+=c;await sl(65)}await sl(2700);r.classList.add('sel');await sl(500);r.textContent='';r.classList.remove('sel');await sl(250)}})();

/* portrait (fixed size, not resizable) */

const pf=$('#pf');
const sz={w:Math.min(380,$('#stage').clientWidth-40),h:475};
pf.style.width=sz.w+'px';pf.style.height=sz.h+'px';

/* Sam */

(async()=>{const sam=$('#sam'),b=$('#bub'),bt=$('#bt');
 const C=COMMENTS;
 for(let i=0;;i++){const c=C[i%4],L=pf.offsetLeft,T=pf.offsetTop;
  sam.style.left=L+c[0]*sz.w+'px';sam.style.top=T+c[1]*sz.h+'px';await sl(1200);
  bt.textContent=c[2];b.classList.toggle('fl',c[0]>.55);b.classList.add('on');await sl(2500);b.classList.remove('on');await sl(350)}})();

/* about word reveal */

const st=$('#stmt');
st.innerHTML=st.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');

const ws=[...st.children];

/* noodles */

const nz=$('#nz'),NS='http://www.w3.org/2000/svg';

nz.innerHTML='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9z" fill="#64748B"/></marker></defs>';

const pa=[],dt=[];
for(let i=0;i<3;i++){const p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke','#64748B');p.setAttribute('stroke-width','1.5');p.setAttribute('pathLength','1');p.setAttribute('stroke-dasharray','1 1');nz.appendChild(p);pa.push(p);
 const c=document.createElementNS(NS,'circle');c.setAttribute('r','6');c.setAttribute('fill','#C8FF00');c.setAttribute('stroke','#111');c.setAttribute('stroke-width','1');nz.appendChild(c);dt.push(c);
 const o=document.createElementNS(NS,'circle');o.setAttribute('r','4');o.setAttribute('fill','#fff');o.setAttribute('stroke','#64748B');o.id='po'+i;nz.insertBefore(o,p)}
function upd(){
 const cs=[...document.querySelectorAll('.st')],host=$('#steps').getBoundingClientRect(),vh=innerHeight;
 ws.forEach((w,i)=>{const r=st.getBoundingClientRect();const p=cl((vh*.85-r.top)/(r.height+vh*.35),0,1)*1.15;w.style.opacity=.22+.78*cl(p*ws.length-i,0,1)});
 for(let i=0;i<3;i++){const a=cs[i].getBoundingClientRect(),b=cs[i+1].getBoundingClientRect();
  const left=i%2==0,x1=(left?a.right:a.left)-host.left+(left?-30:30),y1=a.bottom-host.top,x2=(left?b.right-b.width*.25:b.left+b.width*.25)-host.left,y2=b.top-host.top-8;
  const d=`M${x1} ${y1} C${x1} ${y1+60},${x2} ${y2-60},${x2} ${y2}`;
  pa[i].setAttribute('d',d);const o=$('#po'+i);o.setAttribute('cx',x1);o.setAttribute('cy',y1);
  const lab=$('#ot'+i);lab.style.left=(x1+10)+'px';lab.style.top=(y1+8)+'px';
  const p=cl((vh*.8-a.bottom)/(b.top-a.bottom+vh*.25),0,1);
  pa[i].style.strokeDashoffset=1-p;pa[i].setAttribute('marker-end',p>.97?'url(#ar)':'');
  const L=pa[i].getTotalLength(),pt=pa[i].getPointAtLength(L*p);dt[i].setAttribute('cx',pt.x);dt[i].setAttribute('cy',pt.y);dt[i].style.opacity=p>0&&p<1?1:0}}
let tk=0;
const rq=()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;upd()})}};

addEventListener('scroll',rq,{passive:true});
addEventListener('resize',rq);
addEventListener('load',rq);
rq();

/* ---- Contact: open the visitor's mail app with a drafted email (see CONTACT in data.js) ---- */
const toast=$('#toast');let tt;
function say(html){toast.innerHTML=html;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),6000)}
document.addEventListener('click',async e=>{
  const a=e.target.closest('a');if(!a)return;
  if(a.getAttribute('href')==='#'){e.preventDefault();return}
  if(!a.dataset.mail)return;
  e.preventDefault();
  const [sub,body]=CONTACT.subjects[a.dataset.mail]||CONTACT.subjects.hello,s=encodeURIComponent(sub),b=encodeURIComponent(body);
  const m=document.createElement('a');m.href='mailto:'+CONTACT.email+'?subject='+s+'&body='+b;m.target='_blank';m.rel='noopener';document.body.appendChild(m);m.click();m.remove();
  try{await navigator.clipboard.writeText(CONTACT.email)}catch(_){}
  say('Opening your mail app. Email copied. <a href="https://mail.google.com/mail/?view=cm&fs=1&to='+CONTACT.email+'&su='+s+'&body='+b+'" target="_blank" rel="noopener">Use Gmail instead</a>');
});
/* ---- Scroll progress bar ---- */
const bar=$('#bar');
addEventListener('scroll',()=>{bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'},{passive:true});

/* ---- Lightbox: swipeable carousel ----
   Resume pages open together: swipe / drag / arrows / dots / ← → keys.
   Nocturne screenshots open as a single image. Click the backdrop, ✕ or Esc to close. */
const lb=$('#lb'),trk=$('#trk'),dots=$('#dots'),cnt=$('#cnt'),pv=$('#lbp'),nx=$('#lbn');
let idx=0,n=0,moved=false,down=false,dragging=false,sx=0,dx=0,t0=0;
const isOn=()=>lb.classList.contains('on');
const pos=(px=0)=>{trk.style.transform='translate3d(calc('+(-idx*100)+'% + '+px+'px),0,0)'};

function go(i){
  idx=cl(i,0,n-1);
  pos();
  [...trk.children].forEach((s,k)=>s.classList.toggle('act',k==idx));
  dots.innerHTML=Array.from({length:n},(_,k)=>'<button type="button" data-i="'+k+'" class="'+(k==idx?'on':'')+'" aria-label="Page '+(k+1)+'"></button>').join('');
  cnt.textContent=(idx+1)+' / '+n;
  pv.hidden=n<2||idx==0;nx.hidden=n<2||idx==n-1;dots.hidden=cnt.hidden=n<2;
}
function openLB(srcs,alts,start){
  trk.innerHTML=srcs.map((s,i)=>'<div class="sl"><img src="'+s+'" alt="'+alts[i]+'" draggable="false"></div>').join('');
  n=srcs.length;idx=start;
  trk.classList.add('drag');pos();void trk.offsetWidth;trk.classList.remove('drag');
  lb.classList.add('on');
  requestAnimationFrame(()=>go(idx));
}
const closeLB=()=>lb.classList.remove('on');

/* swipe / drag with rubber-band at the ends */
lb.addEventListener('pointerdown',e=>{
  if(!isOn()||n<2||e.target.closest('button'))return;
  down=true;moved=false;sx=e.clientX;dx=0;t0=performance.now();
});
lb.addEventListener('pointermove',e=>{
  if(!down)return;
  dx=e.clientX-sx;
  if(!dragging&&Math.abs(dx)>6){dragging=moved=true;trk.classList.add('drag');try{lb.setPointerCapture(e.pointerId)}catch(_){}}
  if(dragging){const edge=(idx==0&&dx>0)||(idx==n-1&&dx<0);pos(edge?dx*.3:dx)}
});
const endDrag=()=>{
  if(!down)return;down=false;
  if(!dragging)return;
  dragging=false;trk.classList.remove('drag');
  const v=Math.abs(dx)/Math.max(1,performance.now()-t0);
  go(Math.abs(dx)>70||v>.5?idx+(dx<0?1:-1):idx);
};
lb.addEventListener('pointerup',endDrag);
lb.addEventListener('pointercancel',endDrag);

document.addEventListener('click',e=>{
  if(isOn()){
    if(e.target.closest('#lbx')){closeLB();return}
    if(e.target.closest('#lbp')){go(idx-1);return}
    if(e.target.closest('#lbn')){go(idx+1);return}
    const d=e.target.closest('.dots button');if(d){go(+d.dataset.i);return}
    if(moved){moved=false;return}
    if(e.target.closest('img'))return;
    closeLB();return;
  }
  const s=e.target.closest('.shot,.paper');if(!s)return;
  if(s.classList.contains('paper')){
    const imgs=[...document.querySelectorAll('.paper img')];
    openLB(imgs.map(i=>i.src),imgs.map(i=>i.alt),imgs.indexOf($('img',s)));
  }else{const i=$('img',s);openLB([i.src],[i.alt],0)}
});
addEventListener('keydown',e=>{
  if(!isOn())return;
  if(e.key=='Escape')closeLB();
  if(e.key=='ArrowRight')go(idx+1);
  if(e.key=='ArrowLeft')go(idx-1);
});
