/* script.js — Interactivity for Joannara: The Nigerian River-Titan
   Works with index.html + style.css

   Features included:
   ✔ Hero roar reveal effect
   ✔ Timeline scroll-reveal animation
   ✔ Carousel (next/prev + wrap-around)
   ✔ Simple interactive map placeholder glowing on click
   ✔ Witness form demo handler (no backend)

   Optional expansions (tell me if you want them):
   - Add actual audio for her roar
   - Auto-playing carousel
   - Map path animation (SVG drawing)
   - LocalStorage save of witness reports
*/

/*********************
 * Helper utilities
 *********************/
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];
const 
/*********************
 * HERO — ROAR BUTTON
 *********************/
(function initHeroRoar(){
  const btn = $('#reveal-roar');
  const hero = $('#hero');
  if(!btn || !hero) return;

  btn.addEventListener('click', () => {
    hero.classList.toggle('revealed');

    // If you want real audio later, insert it here
    // const audio = new Audio('audio/roar.mp3');
    // audio.play();
  });
})();

/*****************************
 * TIMELINE — SCROLL REVEAL
 *****************************/
(function initTimelineReveal(){
  const steps = $$('.timeline-step');
  if(!steps.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.15 });

  steps.forEach(step => observer.observe(step));
})();

/*********************
 * CAROUSEL
 *********************/
(function initCarousel(){
  const carousel = $('#photo-carousel');
  if(!carousel) return;

  const slides = $$('.slide', carousel);
  const prevBtn = $('.prev', carousel);
  const nextBtn = $('.next', carousel);

  let index = 0;

  function showSlide(i){
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
  }

  function wrap(i){
    if(i < 0) return slides.length - 1;
    if(i >= slides.length) return 0;
    return i;
  }

  prevBtn.addEventListener('click', () => {
    index = wrap(index - 1);
    showSlide(index);
  });

  nextBtn.addEventListener('click', () => {
    index = wrap(index + 1);
    showSlide(index);
  });
})();

/*********************
 * MIGRATION MAP DEMO
 *********************/
(function initMap(){
  const map = $('#migration-map');
  if(!map) return;

  map.addEventListener('click', () => {
    // Add a glow or pulse when clicked
    map.classList.add('map-animate');
    map.style.boxShadow = '0 0 30px rgba(43,182,115,0.4)';

    setTimeout(() => {
      map.style.boxShadow = 'none';
      map.classList.remove('map-animate');
    }, 600);
  });
})();

/*****************************
 * WITNESS FORM — DEMO ONLY
 *****************************/
(function initForm(){
  const form = $('#witness-form');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    alert('Report submitted! (Demo only — no data sent)');
    form.reset();
  });
})();

/*********************************
 * DATA EXTRACTION FROM JSON TAG
 *********************************/
(function readCreatureData(){
  const el = $('#creature-data');
  if(!el) return;

  try{
    const data = JSON.parse(el.textContent);
    console.log('Creature data loaded:', data);
    // You can use this data to populate the UI dynamically.
  } catch(err){
    console.error('Error parsing creature data:', err);
  }
})();

/******** END OF FILE ********/
