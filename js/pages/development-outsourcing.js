// Development Outsourcing Page - Page-Specific JavaScript

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('lead-form');
	if (form) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();

			if (!form.reportValidity()) {
				return;
			}

			const formData = new FormData(form);
			const data = {
				name: formData.get('name'),
				email: formData.get('email'),
				phone: formData.get('phone'),
				company: formData.get('company'),
				industry: formData.get('industry'),
				message: formData.get('message'),
				source: 'development-outsourcing-page'
			};

			const statusDiv = document.getElementById('status');
			statusDiv.textContent = 'Sending...';

			fetch('https://api.sourceio.com/leads', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(data)
			})
			.then(response => {
				if (response.ok) {
					statusDiv.textContent = '✓ Message sent! We\'ll be in touch within 24 hours.';
					form.reset();
					setTimeout(() => {
						statusDiv.textContent = '';
					}, 5000);
				} else {
					statusDiv.textContent = 'Error sending message. Please try again.';
				}
			})
			.catch(error => {
				console.error('Form submission error:', error);
				statusDiv.textContent = 'Error sending message. Please try again.';
			});
		});
	}

	// Scroll Reveal Animation
	const revealElements = document.querySelectorAll('.reveal');
	const revealOptions = {
		threshold: 0.15,
		rootMargin: '0px 0px -50px 0px'
	};

	const revealOnScroll = new IntersectionObserver(function(entries) {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
			}
		});
	}, revealOptions);

	revealElements.forEach(element => revealOnScroll.observe(element));

	// Staggered Animation for Cards
	const cards = document.querySelectorAll('.why-card, .service-card, .step');
	cards.forEach((card, index) => {
		card.style.setProperty('--animation-delay', (index * 0.1) + 's');
	});

	// Counter Animation for Statistics
	function animateCounter(element, target, duration = 1500) {
		let start = 0;
		const increment = target / (duration / 16);
		const interval = setInterval(() => {
			start += increment;
			if (start >= target) {
				element.textContent = target;
				clearInterval(interval);
			} else {
				element.textContent = Math.floor(start);
			}
		}, 16);
	}

	const proofElements = document.querySelectorAll('.proof strong');
	const proofSection = document.querySelector('.proof');

	if (proofSection) {
		const proofObserver = new IntersectionObserver(function(entries) {
			entries.forEach(entry => {
				if (entry.isIntersecting && !proofSection.dataset.animated) {
					proofSection.dataset.animated = 'true';
					proofElements.forEach(element => {
						const text = element.textContent.replace(/[^0-9]/g, '');
						if (text) {
							animateCounter(element, parseInt(text));
						}
					});
				}
			});
		}, { threshold: 0.5 });

		proofObserver.observe(proofSection);
	}

	// Parallax Effect on Hero Visual
	const heroVisual = document.querySelector('.hero-visual');
	if (heroVisual && heroVisual.querySelector('img')) {
		window.addEventListener('scroll', function() {
			const scrollY = window.scrollY;
			const parallax = scrollY * 0.5;
			heroVisual.querySelector('img').style.transform = `translateY(${parallax}px)`;
		});
	}

	// Update Year in Footer
	const yearElements = document.querySelectorAll('[data-year]');
	const currentYear = new Date().getFullYear();
	yearElements.forEach(element => {
		element.textContent = currentYear;
	});
});
