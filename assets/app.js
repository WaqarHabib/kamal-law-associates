const header=document.querySelector('header');
const floating=document.querySelector('.floating');
const hero=document.querySelector('.hero');
function onScroll(){
  header?.classList.toggle('scrolled',scrollY>40);
  const past=hero?scrollY>hero.offsetHeight-220:scrollY>500;
  floating?.classList.toggle('show',past);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
function sendWhatsApp(ev){ev.preventDefault();const n=document.getElementById('name')?.value||'';const m=document.getElementById('message')?.value||'';window.open('https://wa.me/923368022220?text='+encodeURIComponent(`Assalamualaikum, I am ${n}. ${m}`),'_blank');}
