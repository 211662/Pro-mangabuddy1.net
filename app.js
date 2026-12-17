const searchPanel=document.querySelector('#searchPanel');
document.querySelector('#searchToggle').addEventListener('click',()=>{searchPanel.classList.add('open');setTimeout(()=>document.querySelector('#searchInput').focus(),250)});
document.querySelector('#searchClose').addEventListener('click',()=>searchPanel.classList.remove('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')searchPanel.classList.remove('open')});

const track=document.querySelector('#mangaTrack');
document.querySelector('#nextBtn').addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.72,behavior:'smooth'}));
document.querySelector('#prevBtn').addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.72,behavior:'smooth'}));

document.querySelectorAll('#filters button').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('#filters .active').classList.remove('active');button.classList.add('active');
  document.querySelectorAll('.manga-card').forEach(card=>card.classList.toggle('hidden',button.dataset.filter!=='all'&&card.dataset.genre!==button.dataset.filter));
}));

document.querySelectorAll('.save').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('saved');button.setAttribute('aria-label',button.classList.contains('saved')?'Remove saved title':'Save title')}));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelector('#menuButton').addEventListener('click',()=>document.querySelector('#searchPanel').classList.toggle('open'));
