
gsap.registerPlugin(ScrollTrigger);

// =========================================
// NAVBAR SCROLL
// =========================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){

    navbar.classList.add('navbar-scrolled');

  }else{

    navbar.classList.remove('navbar-scrolled');

  }

});


// =========================================
// SMOOTH SCROLL NAV
// =========================================

document.querySelectorAll('.nav-menu a').forEach(anchor => {

  anchor.addEventListener('click', function(e){

    e.preventDefault();

    const target =
    document.querySelector(this.getAttribute('href'));

    target.scrollIntoView({

      behavior:'smooth'

    });

  });

});


// =========================================
// RIPPLE EFFECT
// =========================================

const buttons = document.querySelectorAll(
  '.hero-btn, .nav-menu a, .text-link'
);

buttons.forEach(button => {

  button.addEventListener('click', function(e){

    const ripple =
    document.createElement('span');

    ripple.classList.add('ripple');

    this.appendChild(ripple);

    const x =
    e.clientX - e.target.offsetLeft;

    const y =
    e.clientY - e.target.offsetTop;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    setTimeout(() => {

      ripple.remove();

    }, 700);

  });

});


// =========================================
// PROJECT CARDS 3D
// =========================================

const projectCards =
document.querySelectorAll('.project-card');

projectCards.forEach(card => {

  card.addEventListener('mousemove', (e) => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const moveX =
    (x - rect.width / 2) / 25;

    const moveY =
    (y - rect.height / 2) / 25;

    card.style.transform = `
      rotateY(${moveX}deg)
      rotateX(${-moveY}deg)
      scale(.97)
    `;

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform = `
      rotateY(0deg)
      rotateX(0deg)
      scale(1)
    `;

  });

});


// =========================================
// UNIVERSE FULLSCREEN TRANSITION
// =========================================

const universeModal =
document.querySelector('.universe-modal');

const modalTitle =
document.querySelector('.modal-title');

const modalText =
document.querySelector('.modal-text');

const closeModal =
document.querySelector('.close-modal');

const orbitItems =
document.querySelectorAll('.orbit');

orbitItems.forEach(item => {

  item.addEventListener('click', () => {

    const universe =
    item.dataset.universe;

    modalTitle.innerText =
    universe;

    modalText.innerText =
    `Bienvenido al universo de ${universe}`;

    universeModal.classList.add('active');

    gsap.fromTo('.modal-content',

      {
        scale:.8,
        opacity:0
      },

      {
        scale:1,
        opacity:1,
        duration:1,
        ease:'power4.out'
      }

    );

    document.body.style.overflow =
    'hidden';

  });

});

closeModal.addEventListener('click', () => {

  universeModal.classList.remove('active');

  document.body.style.overflow =
  '';

});


// =========================================
// HERO PARALLAX
// =========================================

window.addEventListener('mousemove', (e) => {

  const glow =
  document.querySelector('.hero-glow');

  const x =
  e.clientX / window.innerWidth;

  const y =
  e.clientY / window.innerHeight;

  glow.style.transform = `
    translateY(-50%)
    translate(${x * 35}px, ${y * 35}px)
  `;

});


// =========================================
// HERO INTRO
// =========================================

window.addEventListener('load', () => {

  gsap.from('.hero-content', {

    opacity:0,
    y:80,
    duration:1.4,
    ease:'power4.out'

  });

  gsap.from('.hero-image-placeholder', {

    opacity:0,
    x:120,
    duration:1.8,
    ease:'power4.out'

  });

});


// =========================================
// SCROLL REVEAL GSAP
// =========================================

gsap.utils.toArray(
  '.about, .projects, .services, .cta, .universe'
).forEach(section => {

  gsap.from(section, {

    opacity:0,
    y:80,

    duration:1.2,

    ease:'power3.out',

    scrollTrigger:{

      trigger:section,
      start:'top 85%'

    }

  });

});
// =========================================
// ORBITS FLOATING
// =========================================

gsap.to('.orbit-1', {

  y:-20,
  repeat:-1,
  yoyo:true,
  duration:3

});

gsap.to('.orbit-2', {

  y:20,
  repeat:-1,
  yoyo:true,
  duration:4

});

gsap.to('.orbit-3', {

  y:-30,
  repeat:-1,
  yoyo:true,
  duration:5

});

gsap.to('.orbit-4', {

  y:20,
  repeat:-1,
  yoyo:true,
  duration:4

});

gsap.to('.orbit-5', {

  y:-20,
  repeat:-1,
  yoyo:true,
  duration:3

});


// =========================================
// MOBILE MENU
// =========================================

const mobileBtn =
document.querySelector('.menu-mobile');

const navMenu =
document.querySelector('.nav-menu');

mobileBtn.addEventListener('click', () => {

  navMenu.classList.toggle('show-menu');

});
// =========================================
// SMOOTH SCROLL NAVBAR
// =========================================

document.querySelectorAll('.nav-menu a').forEach(link => {

  link.addEventListener('click', function(e){

    e.preventDefault();

    const target =
    document.querySelector(
      this.getAttribute('href')
    );

    target.scrollIntoView({

      behavior:'smooth',
      block:'start'

    });

  });

});
// =========================================
// HORIZONTAL REEL SCROLL
// =========================================

gsap.to('.projects-grid', {

  x: () => -(document.querySelector('.projects-grid').scrollWidth - window.innerWidth + 200),

  ease:'none',

  scrollTrigger:{

    trigger:'.projects',
    start:'top top',
    end:'+=3000',
    scrub:1,
    pin:true,
    anticipatePin:1

  }

});
// =========================================
// GSAP
// =========================================

gsap.registerPlugin(ScrollTrigger);


// =========================================
// HORIZONTAL PROJECTS
// =========================================

window.addEventListener('load', () => {

  const projectsGrid =
  document.querySelector('.projects-grid');

  gsap.to(projectsGrid, {

    x: () => -(projectsGrid.scrollWidth - window.innerWidth + 120),

    ease: "none",

    scrollTrigger: {

      trigger: ".projects",

      start: "top top",

      end: () => `+=${projectsGrid.scrollWidth}`,

      scrub: 1,

      pin: true,

      anticipatePin: 1,

      invalidateOnRefresh: true

    }

  });

});  
