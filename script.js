// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}})});

// Simple contact form handler
const form=document.querySelector('.contact-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();alert('Thanks — I will respond within 48 hours.');form.reset();})}

// Reveal on scroll
const io=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');io.unobserve(entry.target)}})},{threshold:0.08});
document.querySelectorAll('.card, .skill, .stat').forEach(el=>{el.classList.add('hidden');io.observe(el)});