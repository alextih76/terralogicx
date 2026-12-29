(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],menu=$('#menu'),nav=$('#nav'),toc=$('.toc');
function toggle(on){nav.classList.toggle('open',on);menu.textContent=on?'Закрыть ×':'Меню ☰';menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
if(toc){
const b=toc.querySelector('button');b.onclick=()=>{const state=toc.classList.toggle('expanded');b.setAttribute('aria-expanded',state);b.textContent=state?'Свернуть содержание −':'Содержание +'};
toc.querySelectorAll('a').forEach(a=>a.onclick=()=>{if(toc.classList.contains('expanded'))b.click()});
}
const tabs=$$('.tabs button');
function choose(i){tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$$('.faqbox>div').forEach((x,j)=>x.hidden=i!==j)}
tabs.forEach((b,i)=>b.onclick=()=>choose(i));
if(tabs.length)choose(0);function deep(){if(!tabs.length)return;let h=location.hash.slice(1);const a={'kak-rabotaet':'how','chto-proveryaem':'scope',primer:'example','dva-etapa':'about',sravnenie:'prices',metodika:'about',author:'about','service-facts':'prices',situacii:'faq',voprosy:'faq'};
if(h==='voprosy'||h.startsWith('service-question-'))choose(1);
if(h==='situacii'||h.startsWith('land-situation-'))choose(0);
if(a[h])document.getElementById(a[h]).scrollIntoView()}
window.addEventListener('hashchange',deep);deep();
$$('[name=query]').forEach(q=>q.addEventListener('input',()=>{$$('[name=query]').forEach(p=>{if(q!==p){p.value=q.value;p.closest('form').querySelector('.err').textContent=''}})}));
if(location.protocol==='file:')$$('a[href]').forEach(a=>{if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'});
})();

(()=>{
const get=id=>document.getElementById(id);
const sheets=[1,2,3].map(i=>'../assets-2v/preview-'+i+'.webp');
const rows=[...document.querySelectorAll('[data-sheet]')],viewer=get('viewer');
let page=2;
function show(n){
 const previous=page;
 page=(n+3)%3;
 rows.forEach((el,i)=>el.setAttribute('aria-pressed',i===page));
 get('sheet').src=sheets[page];
 get('sheet').alt=rows[page].querySelector('b').textContent;
 get('page').textContent='Страница '+(page+1)+' из 3';
 if(page!==previous)document.dispatchEvent(new CustomEvent('tlx:report-page-changed',{detail:{page:page+1}}));
}
rows.forEach((el,i)=>el.onclick=()=>{show(i);if(innerWidth<=760)get('zoom').scrollIntoView({block:'center'})});
get('prev').onclick=()=>show(page-1);get('next').onclick=()=>show(page+1);
get('zoom').onclick=()=>{get('big').src=sheets[page];get('big').alt=get('sheet').alt;viewer.showModal();viewer.scrollTop=0};
get('dismiss').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
const bar=document.querySelector('.bar'),field=get('hero-query');
function pin(){bar.classList.toggle('past',field.closest('form').getBoundingClientRect().bottom<bar.offsetHeight)}
addEventListener('scroll',pin,{passive:true});addEventListener('resize',pin);pin();
})();

;(()=>{
const by=id=>document.getElementById(id),d=by('seller'),q=by('questions');
if(!d||!d.showModal)return;
let field;
document.querySelectorAll('.sellopen').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();field=a.closest('section')?.querySelector('[name=query]')||document.querySelector('#hero-query');document.getElementById('nav')?.classList.remove('open');var menu=document.getElementById('menu');if(menu){menu.setAttribute('aria-expanded','false');menu.textContent='Меню ☰';}d.showModal();d.scrollTop=0;by('copymsg').textContent='';
}));
by('sellclose').onclick=()=>d.close();
by('sellorder').onclick=by('returnorder').onclick=()=>{d.close();field.focus();field.scrollIntoView({block:'center'})};
q.onchange=()=>by('answered').textContent='Обсудили '+q.querySelectorAll(':checked').length+' из 25';
by('copylist').onclick=async()=>{
 const txt=Array.from(q.querySelectorAll('label'),(x,i)=>(i+1)+'. '+x.textContent).join('\n');
 try{await navigator.clipboard.writeText(txt);document.dispatchEvent(new Event('tlx:checklist-copied'));by('copymsg').textContent='Все 25 вопросов скопированы.'}
 catch{const area=document.createElement('textarea');area.value=txt;area.style.width='100%';area.setAttribute('aria-label','Список вопросов для копирования');by('copymsg').replaceChildren('Скопируйте выделенный текст.',area);area.select()}
};
})();
