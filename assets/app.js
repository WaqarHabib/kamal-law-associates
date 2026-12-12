const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
function sendWhatsApp(ev){ev.preventDefault();const n=document.getElementById('name')?.value||'';const m=document.getElementById('message')?.value||'';const text=encodeURIComponent(`Assalamualaikum, I am ${n}. ${m}`);window.open(`https://wa.me/923368022220?text=${text}`,'_blank');}
