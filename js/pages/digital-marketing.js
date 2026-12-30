/* Digital Marketing Page - JavaScript */

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('lead-form');
	if (form) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();

			// Validate form
			if (!form.reportValidity()) {
				return;
			}

			// Show success message
			const statusEl = document.getElementById('status');
			if (statusEl) {
				statusEl.textContent = 'Thanks! This demo form needs to be connected to your CRM or form endpoint to receive submissions.';
			}
		});
	}
});

// Scroll Reveal Animation
document.addEventListener('DOMContentLoaded', function() {
	const revealElements = document.querySelectorAll('.reveal');

	const observer = new IntersectionObserver((entries) => {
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

	revealElements.forEach(el => {
		observer.observe(el);
	});
});

// Staggered Animation for Cards
document.addEventListener('DOMContentLoaded', function() {
	const cardGrids = ['.why-grid', '.steps', '.service-grid'];

	cardGrids.forEach(selector => {
		const grid = document.querySelector(selector);
		if (grid) {
			const cards = grid.querySelectorAll('.reveal');
			cards.forEach((card, index) => {
				card.style.setProperty('--animation-delay', `${index * 0.1}s`);
			});
		}
	});
});

// Counter Animation for Statistics
function animateCounter(element, target, duration = 1500) {
	let current = 0;
	const increment = target / (duration / 16);

	const timer = setInterval(() => {
		current += increment;
		if (current >= target) {
			element.textContent = target + '+';
			clearInterval(timer);
		} else {
			element.textContent = Math.floor(current) + '+';
		}
	}, 16);
}

// Observe proof section for counter animation
document.addEventListener('DOMContentLoaded', function() {
	const proof = document.querySelector('.proof');
	if (proof) {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					const counters = entry.target.querySelectorAll('strong');
					counters.forEach(counter => {
						const text = counter.textContent;
						const number = parseInt(text);
						if (!isNaN(number)) {
							animateCounter(counter, number);
						}
					});
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.5 });

		observer.observe(proof);
	}
});

// Parallax Effect on Hero Visual
document.addEventListener('DOMContentLoaded', function() {
	const heroVisual = document.querySelector('.hero-visual');
	if (heroVisual) {
		window.addEventListener('scroll', () => {
			const scrollY = window.scrollY;
			heroVisual.style.transform = `translateY(${scrollY * 0.5}px)`;
		});
	}
});

// Update year in footer
document.addEventListener('DOMContentLoaded', function() {
	const yearElement = document.getElementById('year');
	if (yearElement) {
		yearElement.textContent = new Date().getFullYear();
	}
});

// Smooth scroll to sections
document.addEventListener('DOMContentLoaded', function() {
	const links = document.querySelectorAll('a[href^="#"]');
	links.forEach(link => {
		link.addEventListener('click', function(e) {
			const href = this.getAttribute('href');
			if (href === '#') return;

			const target = document.querySelector(href);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({ behavior: 'smooth' });
			}
		});
	});
});

// Phone, WhatsApp, Email Link Handlers
document.addEventListener('DOMContentLoaded', function() {
	// Handle phone links
	const phoneLinks = document.querySelectorAll('[data-phone-link]');
	phoneLinks.forEach(link => {
		if (window.siteConfig && window.siteConfig.phone) {
			link.href = 'tel:' + window.siteConfig.phone;
		}
	});

	// Handle WhatsApp links
	const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');
	whatsappLinks.forEach(link => {
		if (window.siteConfig && window.siteConfig.whatsapp) {
			link.href = 'https://wa.me/' + window.siteConfig.whatsapp;
		}
	});

	// Handle email links
	const emailLinks = document.querySelectorAll('[data-email-link]');
	emailLinks.forEach(link => {
		if (window.siteConfig && window.siteConfig.email) {
			link.href = 'mailto:' + window.siteConfig.email;
		}
	});
});
