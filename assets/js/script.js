
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu-btn'), links=document.querySelector('.navlinks');
 if(btn&&links) btn.addEventListener('click',()=>links.classList.toggle('open'));
 const slides=[...document.querySelectorAll('.slide')]; let i=0;
 if(slides.length>1){setInterval(()=>{slides[i].classList.remove('active');i=(i+1)%slides.length;slides[i].classList.add('active')},5500)}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 document.querySelectorAll('.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();alert('Thank you. This static demo form is ready to connect to your preferred form or CRM service.')}));
});
