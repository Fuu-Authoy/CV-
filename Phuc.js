// Scroll reveal & small parallax for photo
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    const photoWrap = document.querySelector('.photo-wrap');
  
    function revealScroll(){
      const trigger = window.innerHeight * 0.85;
      reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < trigger){
          el.style.opacity = 1;
          el.style.transform = 'translateY(0)';
        }
      });
    }
  
    // gentle parallax on mouse move for left photo area (subtle)
    if(photoWrap){
      photoWrap.addEventListener('mousemove', e => {
        const rect = photoWrap.getBoundingClientRect();
        const cx = rect.left + rect.width/2;
        const cy = rect.top + rect.height/2;
        const dx = (e.clientX - cx) / 50;
        const dy = (e.clientY - cy) / 50;
        const img = photoWrap.querySelector('.photo');
        if(img){
          img.style.transform = `translate(${dx}px, ${dy}px) scale(1.01)`;
        }
      });
      photoWrap.addEventListener('mouseleave', () => {
        const img = photoWrap.querySelector('.photo');
        if(img) img.style.transform = 'translate(0,0) scale(1)';
      });
    }
  
    revealScroll();
    window.addEventListener('scroll', revealScroll);
  });
  