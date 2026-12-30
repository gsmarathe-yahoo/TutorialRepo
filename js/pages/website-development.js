// Website Development Service Page - Scroll Animations & Interactions

document.addEventListener('DOMContentLoaded', function() {

  // Form Handler
  const leadForm = document.getElementById('lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', function(event) {
      event.preventDefault();

      if (!this.reportValidity()) return;

      const statusElement = document.getElementById('status');
      if (statusElement) {
        statusElement.textContent = 'Thanks! This demo form is not connected yet. Connect it to your email, CRM, or backend to receive enquiries.';
      }
    });
  }

  // Reveal on scroll animation
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // Staggered animation for cards
  const cardContainers = ['.why-grid', '.steps', '.service-grid'];
  cardContainers.forEach(selector => {
    const container = document.querySelector(selector);
    if (container) {
      const cards = container.querySelectorAll('[class*="card"], [class*="step"]');
      cards.forEach((card, index) => {
        card.style.setProperty('--animation-delay', `${index * 100}ms`);
      });
    }
  });

  // Counter animation for numbers
  const animateCounter = (element, target, duration = 1000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = Math.floor(target);
        clearInterval(counter);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  };

  // Observe proof stats
  const proofElements = document.querySelectorAll('.proof strong');
  if ('IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const text = entry.target.textContent;
          const number = parseInt(text);
          if (!isNaN(number)) {
            animateCounter(entry.target, number, 1500);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    proofElements.forEach(el => statsObserver.observe(el));
  }

  // Parallax effect on hero visual
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const offset = scrolled * 0.5;
      heroVisual.style.transform = `translateY(${offset}px)`;
    });
  }

  // Update year in footer
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
