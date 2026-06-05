/* ==========================
   AOS INITIALIZATION
========================== */
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* ==========================
   LOADER
========================== */
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
            document.body.style.opacity = '1';
        }, 700);
    }

    // Lazy load images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('img-loaded');
                imageObserver.unobserve(entry.target);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
});

/* ==========================
   STICKY HEADER
========================== */
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ==========================
   SCROLL PROGRESS BAR
========================== */
const progress = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const width = (window.pageYOffset / total) * 100;
    progress.style.width = width + '%';
});

/* ==========================
   COUNTER ANIMATION
========================== */
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = Number(counter.dataset.target) || 0;
        let current = 0;
        const increment = target / 120;
        const update = () => {
            current += increment;
            if(current < target){
                counter.innerText = Math.floor(current).toLocaleString();
                requestAnimationFrame(update);
            } else {
                counter.innerText = target.toLocaleString() + '+';
            }
        };
        update();
        counterObserver.unobserve(counter);
    });
}, {threshold: 0.4});
counters.forEach(counter => counterObserver.observe(counter));

/* ==========================
   PROJECT FILTERING
========================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset.filter;
        projectCards.forEach(card => {
            if(filter === 'all' || card.classList.contains(filter)){
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(.9)';
                setTimeout(()=> card.style.display='none',300);
            }
        });
    });
});

/* ==========================
   TESTIMONIAL SLIDER
========================== */
const testimonials = document.querySelectorAll('.testimonial-card');
let testimonialIndex = 0;
function showTestimonial(index){
    testimonials.forEach(card => card.classList.remove('active'));
    testimonials[index].classList.add('active');
}
setInterval(()=>{
    testimonialIndex++;
    if(testimonialIndex >= testimonials.length) testimonialIndex = 0;
    showTestimonial(testimonialIndex);
},5000);

/* ==========================
   MOBILE MENU TOGGLE
========================== */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if(hamburger){
    hamburger.addEventListener('click',()=>{
        navLinks.classList.toggle('mobile-active');
        hamburger.classList.toggle('open');
    });
}
document.querySelectorAll('.nav-links a').forEach(link=>{
    link.addEventListener('click',()=>{
        navLinks.classList.remove('mobile-active');
        hamburger.classList.remove('open');
    });
});

/* ==========================
   HERO PARALLAX
========================== */
const hero = document.querySelector('.hero');
if(hero){
  window.addEventListener('scroll', ()=>{
      hero.style.backgroundPositionY = window.scrollY*0.4 + 'px';
  });
}

/* ==========================
   CUSTOM CURSOR
========================== */
const cursor = document.querySelector('.cursor');
if(cursor){
  window.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
  });
}

/* ==========================
   ACTIVE NAV LINK ON SCROLL
========================== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', ()=>{
    let current = '';
    sections.forEach(section=>{
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if(pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight){
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(link=>{
        link.classList.remove('active-link');
        if(link.getAttribute('href') === '#' + current){
            link.classList.add('active-link');
        }
    });
});

/* ==========================
   SMOOTH SCROLL FOR ANCHORS
========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
        const target = document.querySelector(this.getAttribute('href'));
        if(!target) return;
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth'});
    });
});

/* ==========================
   CTA / BUTTON HOVER MICROS
========================== */
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button=>{
    button.addEventListener('mouseenter',()=>{button.style.transform='translateY(-3px)';});
    button.addEventListener('mouseleave',()=>{button.style.transform='translateY(0)';});
});

/* ==========================
   MOBILE BOTTOM NAV ACTIVE
========================== */
const mobileNavLinks = document.querySelectorAll('.mobile-bottom-nav a');
mobileNavLinks.forEach(link=>{
    link.addEventListener('click',()=>{
        mobileNavLinks.forEach(item=>item.classList.remove('active'));
        link.classList.add('active');
    });
});