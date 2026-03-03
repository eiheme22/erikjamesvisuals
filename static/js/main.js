// Custom cursor
const cur=document.getElementById('cur'),ring=document.getElementById('cur-r');
if(cur&&ring){
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
  (function loop(){rx+=(mx-rx)*.14;ry+=(my-ry)*.14;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();
  document.querySelectorAll('a,button,.gi,.genre-pill,.skill-item,.blog-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.style.transform='translate(-50%,-50%) scale(2.5)';ring.style.width='56px';ring.style.height='56px'});
    el.addEventListener('mouseleave',()=>{cur.style.transform='translate(-50%,-50%) scale(1)';ring.style.width='32px';ring.style.height='32px'});
  });
}

// Scroll reveal
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}});
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Gallery filter
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.gi').forEach(gi=>{
      gi.classList.toggle('hidden',f!=='all'&&!gi.classList.contains(f));
    });
  });
});

// Netlify identity for CMS
if(window.netlifyIdentity){
  window.netlifyIdentity.on('init',user=>{
    if(!user){
      window.netlifyIdentity.on('login',()=>{document.location.href='/admin/'});
    }
  });
}
