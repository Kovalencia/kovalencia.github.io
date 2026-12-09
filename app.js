const viewer=document.querySelector('#viewer'),pages=document.querySelector('#pages'),download=document.querySelector('#download');
const documents={
ege:{title:'Чек-лист подготовки к ЕГЭ',pdf:'assets/checklist-ege.pdf',files:Array.from({length:7},(_,i)=>`assets/checklist-ege-page-${i+1}-large.webp`)},
oge:{title:'Чек-лист подготовки к ОГЭ',pdf:'assets/checklist-oge.pdf',files:Array.from({length:5},(_,i)=>`assets/checklist-oge-page-${i+1}-large.webp`)},
homework:{title:'Проверка домашней работы',files:Array.from({length:4},(_,i)=>`assets/homework-page-${i+1}-large.webp`)},
salts:{title:'Задания по кислым солям',pdf:'assets/acid-salts.pdf',files:Array.from({length:7},(_,i)=>`assets/acid-salts-page-${i+1}-large.webp`)},
diploma:{title:'Диплом с отличием',files:['assets/diploma-large.webp']},fipi:{title:'Удостоверение ФИПИ',files:['assets/fipi-certificate-large.webp']}};
document.querySelectorAll('[data-document],[data-full]').forEach(button=>button.addEventListener('click',()=>{
const doc=button.dataset.document?documents[button.dataset.document]:{title:button.querySelector('img').alt,files:[button.dataset.full]};
document.querySelector('#viewer-title').textContent=doc.title;
pages.replaceChildren(...doc.files.map((src,i)=>{const img=new Image();img.src=src;img.alt=doc.title+' — страница '+(i+1);img.loading=i?'lazy':'eager';return img;}));
download.replaceChildren();if(doc.pdf){const a=document.createElement('a');a.href=doc.pdf;a.download='';a.textContent='Скачать PDF';a.className='viewer-download';download.append(a);}
viewer.classList.remove("zoomed");document.querySelector("#zoom").textContent="Увеличить";document.querySelector("#zoom").setAttribute("aria-pressed","false");viewer.showModal();viewer.scrollTop=0;
}));
document.querySelector('#close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('#menu');
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});

document.querySelector("#zoom").addEventListener("click",()=>{const on=viewer.classList.toggle("zoomed");document.querySelector("#zoom").textContent=on?"Вписать":"Увеличить";document.querySelector("#zoom").setAttribute("aria-pressed",String(on));});

document.querySelectorAll('[data-review-files]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();const title=link.dataset.reviewTitle;document.querySelector('#viewer-title').textContent=title;pages.replaceChildren(...JSON.parse(link.dataset.reviewFiles).map((src,i)=>{const img=new Image();img.src=src;img.alt=title+' — оригинальное сообщение'+(JSON.parse(link.dataset.reviewFiles).length>1?' '+(i+1):'');return img;}));download.replaceChildren();viewer.classList.remove('zoomed');document.querySelector('#zoom').textContent='Увеличить';document.querySelector('#zoom').setAttribute('aria-pressed','false');viewer.showModal();viewer.scrollTop=0;}));

function revealLessonDuration(){if(location.hash==='#lesson-duration'){const target=document.getElementById('lesson-duration');if(target){target.open=true;target.scrollIntoView({block:'start'});}}}window.addEventListener('hashchange',revealLessonDuration);document.querySelectorAll('a[href="#lesson-duration"]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('lesson-duration').open=true;}));revealLessonDuration();
