'use strict';
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('is-open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('is-open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const galleryItems=Array.from(document.querySelectorAll('.media-grid .media-item'));
const filters=Array.from(document.querySelectorAll('[data-filter]'));
let filter='all';
filters.forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelector('.media-grid').dataset.view=filter;filters.forEach(el=>{const selected=el===button;el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected))});galleryItems.forEach(item=>item.hidden=filter!=='all'&&item.dataset.type!==filter)}));
const dialog=document.querySelector('#media-dialog'),caption=document.querySelector('#media-caption'),body=document.querySelector('#media-body'),counter=document.querySelector('#media-counter'),prev=document.querySelector('#prev-media'),next=document.querySelector('#next-media');
const mediaList=galleryItems.map(el=>({id:el.dataset.media,type:el.dataset.type,label:el.querySelector('.media-label').textContent,alt:el.querySelector('img').alt}));
let activeMedia=[],activeIndex=0,returnFocus=null;
function renderMedia(){
  const m=activeMedia[activeIndex];if(!m)return;
  body.replaceChildren();
  if(m.type==='video'){const v=document.createElement('video');v.src='assets/'+m.id+'.mp4';v.poster='assets/'+m.id+'.webp';v.controls=true;v.playsInline=true;v.preload='metadata';v.setAttribute('aria-label',m.alt);body.append(v)}
  else{const im=new Image();im.src='assets/'+m.id+'.webp';im.alt=m.alt;body.append(im)}
  caption.textContent=m.label;counter.textContent=(activeIndex+1)+' / '+activeMedia.length;prev.disabled=activeIndex===0;next.disabled=activeIndex===activeMedia.length-1;
}
function showMedia(id,trigger){activeMedia=trigger.closest('.media-grid')?mediaList.filter(m=>filter==='all'||m.type===filter):mediaList;activeIndex=activeMedia.findIndex(m=>m.id===id);if(activeIndex<0)return;returnFocus=trigger;renderMedia();dialog.showModal();document.body.style.overflow='hidden'}
document.querySelectorAll('[data-media]').forEach(el=>el.addEventListener('click',()=>showMedia(el.dataset.media,el)));
function go(n){const index=activeIndex+n;if(index>=0&&index<activeMedia.length){activeIndex=index;renderMedia()}}
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
document.querySelector('#close-media').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{body.replaceChildren();document.body.style.overflow='';if(returnFocus)returnFocus.focus()});
dialog.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}if(e.key==='ArrowRight'){e.preventDefault();go(1)}});
