// about.js — About page interactivity and animations

// Reveal-on-scroll animation with IntersectionObserver
const revealObserver = new IntersectionObserver(
  (items) => {
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add('visible');
        revealObserver.unobserve(item.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Purpose section scroll reveal animation
(function() {
  const items = document.querySelectorAll('.reveal-purpose');
  if (!('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('is-visible'));
    return;
  }
  const revealObserverPurpose = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  items.forEach(item => revealObserverPurpose.observe(item));
})();

// Auto-rotating image carousel (3 images, every 3 seconds)
function initCarousel() {
  const radioButtons = document.querySelectorAll('input[name="story-control"]');
  if (radioButtons.length === 0) return;

  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % radioButtons.length;
    radioButtons[currentIndex].checked = true;
  }, 3000);
}

// Contact form submission handling
document.addEventListener('DOMContentLoaded', () => {
  // Initialize carousel auto-rotation
  initCarousel();
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!e.currentTarget.reportValidity()) return;

      const formMsg = document.getElementById('formMsg');
      if (formMsg) {
        formMsg.style.display = 'block';
      }
      e.currentTarget.reset();
    });
  }

  // Set footer year dynamically
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile menu close on link click
  const navLinks = document.querySelectorAll('#nav .nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const navMenu = document.getElementById('nav');
      if (navMenu && navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });
});
