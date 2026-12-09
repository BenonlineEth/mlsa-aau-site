'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const wide = window.matchMedia('(min-width: 900px)');
function sync(){ menu.hidden = wide.matches; nav.hidden = !wide.matches; menu.setAttribute('aria-expanded','false'); }
sync(); wide.addEventListener('change',sync);
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wide.matches&&!nav.hidden){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.focus();}});
