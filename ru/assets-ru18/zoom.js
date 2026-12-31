(()=>{
const links=[...document.querySelectorAll('.r18 figure .map181')];
if(!links.length||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const d=document.createElement('dialog');
d.id='map181';d.setAttribute('aria-label','Карта участка');
d.innerHTML='<div class="tools181"><button aria-label="Уменьшить">−</button><button aria-label="Вписать карту">100%</button><button aria-label="Увеличить">+</button><a target="_blank" rel="noopener">Оригинал ↗</a><button aria-label="Закрыть">×</button></div><div class="frame181" tabindex="0" aria-label="Карта. Перемещайте пальцем или стрелками"><img draggable="false" alt=""></div><p></p>';
document.body.append(d);
const [minus,reset,plus,close]=d.querySelectorAll('button'),frame=d.querySelector('.frame181'),img=d.querySelector('img'),raw=d.querySelector('a'),pts=new Map();
let scale=1,x=0,y=0,objectUrl;
function draw(){
 const w=frame.clientWidth,h=frame.clientHeight,size=Math.min(w,h)*scale;
 x=Math.max(-Math.max(0,(size-w)/2),Math.min(x,Math.max(0,(size-w)/2)));
 y=Math.max(-Math.max(0,(size-h)/2),Math.min(y,Math.max(0,(size-h)/2)));
 img.style.width=size+'px';img.style.transform='translate('+((w-size)/2+x)+'px,'+((h-size)/2+y)+'px)';
 reset.textContent=Math.round(scale*100)+'%';minus.disabled=scale<=1;plus.disabled=scale>=6;
}
function zoom(n,a=0,b=0){
 n=Math.min(6,Math.max(1,n));x=a+(x-a)*n/scale;y=b+(y-b)*n/scale;scale=n;draw()
}
minus.onclick=()=>zoom(scale/1.5);plus.onclick=()=>zoom(scale*1.5);reset.onclick=()=>zoom(1);close.onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
d.onclose=()=>{document.documentElement.classList.remove('zoom181');pts.clear();if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=null};
for(const a of links){
 a.setAttribute('aria-haspopup','dialog');
 if(a.tagName==='A')a.onkeydown=e=>{if(e.key===' '){e.preventDefault();a.click()}};
 a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();const src=a.querySelector('img');
 img.src=src.src;img.alt=src.alt;d.querySelector('p').textContent=src.alt;
 if(src.src.startsWith('data:')){
 const bin=atob(src.src.split(',')[1]);objectUrl=URL.createObjectURL(new Blob([Uint8Array.from(bin,c=>c.charCodeAt(0))],{type:'image/webp'}));
 }
 raw.href=objectUrl||src.src;
 d.showModal();document.documentElement.classList.add('zoom181');close.focus();scale=innerWidth<760?1.7:1;x=y=0;draw()
 }
}
frame.onpointerdown=e=>{frame.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])};
frame.onpointermove=e=>{
 const old=pts.get(e.pointerId);if(!old)return;
 const q=[e.clientX,e.clientY], other=[...pts].find(([id])=>id!==e.pointerId)?.[1];
 pts.set(e.pointerId,q);
 if(other){
 const len=p=>Math.hypot(p[0]-other[0],p[1]-other[1]),r=frame.getBoundingClientRect();
 if(len(old)>1)zoom(scale*len(q)/len(old),(other[0]+old[0]-r.left-r.right)/2,(other[1]+old[1]-r.top-r.bottom)/2);
 }else{x+=q[0]-old[0];y+=q[1]-old[1];draw()}
};
frame.onlostpointercapture=frame.onpointerup=frame.onpointercancel=e=>pts.delete(e.pointerId);
d.onkeydown=e=>{
 const delta={ArrowLeft:[55,0],ArrowRight:[-55,0],ArrowDown:[0,-55],ArrowUp:[0,55]}[e.key];
 if(delta){e.preventDefault();x+=delta[0];y+=delta[1];draw()}
 if(e.key==='+')plus.click();if(e.key==='-')minus.click()
};
window.addEventListener('resize',()=>{if(d.open)draw()})
})();
