'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.hidden = false;
function closeMenu(){ menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true'; if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open');}});
nav.addEventListener('click',event=>{if(event.target.closest('a')) closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
const dialog=document.querySelector('#photo-dialog');
const dialogImage=document.querySelector('#dialog-image');
const caption=document.querySelector('#dialog-caption');
const closeButton=document.querySelector('#close-dialog');
let previousFocus=null;
if(typeof dialog.showModal==='function'){
  document.querySelectorAll('.photo-link').forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();previousFocus=link;
    dialogImage.src=link.getAttribute('href');
    dialogImage.alt=link.querySelector('img').alt;
    caption.textContent=link.closest('figure').querySelector('h3').textContent;
    dialog.showModal();document.body.classList.add('dialog-open');closeButton.focus();
  }));
  closeButton.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');dialogImage.removeAttribute('src');previousFocus?.focus({preventScroll:true});});
}
