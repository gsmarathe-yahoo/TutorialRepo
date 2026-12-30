// main.js — Core interactive behavior and site configuration application

// Page Loader - Show loader on page load and navigation
(function() {
  // Inject loader HTML if it doesn't exist
  if (!document.querySelector('.loader')) {
    const loaderHTML = `
      <div class="loader-backdrop" id="loaderBackdrop"></div>
      <div class="loader" id="pageLoader"></div>
    `;
    document.body.insertAdjacentHTML('afterbegin', loaderHTML);
  }

  const loader = document.getElementById('pageLoader');
  const backdrop = document.getElementById('loaderBackdrop');

  // Function to show loader
  function showLoader() {
    if (loader) loader.classList.remove('hidden');
    if (backdrop) backdrop.classList.remove('hidden');
  }

  // Function to hide loader
  function hideLoader() {
    if (loader) loader.classList.add('hidden');
    if (backdrop) backdrop.classList.add('hidden');
  }

  // Show loader on page load
  showLoader();

  // Hide loader when page is fully loaded
  window.addEventListener('load', function() {
    setTimeout(hideLoader, 300);
  });

  // Show loader before navigation (when clicking links only - not buttons)
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link && link.href && !link.target && !link.href.startsWith('#')) {
      // Skip dropdown toggles (Products/Services menus)
      if (link.hasAttribute('data-bs-toggle') || link.classList.contains('dropdown-toggle')) {
        return;
      }
      // Skip CTA buttons and form-related buttons
      if (link.classList.contains('btn') || link.classList.contains('button') || link.classList.contains('form-submit-btn')) {
        return;
      }
      // Check if it's an internal link (actual page navigation)
      if (link.hostname === window.location.hostname || !link.hostname) {
        showLoader();
      }
    }
  });

  // Hide loader if page becomes visible (for when users come back to tab)
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      setTimeout(hideLoader, 300);
    }
  });
})();

// Hero H1 Typing Animation (Home page only)
(function() {
  // Wait for page to load
  window.addEventListener('load', function() {
    const h1 = document.querySelector('.hero h1');
    if (!h1) return;

    // Only apply typing animation to home page (check for specific text)
    if (!h1.textContent.includes('Everything Your Business Needs to Grow')) {
      return;
    }

    // Store the original HTML structure
    const originalHTML = h1.innerHTML;
    const fullText = h1.textContent.trim(); // Get all text including span content

    // Clear the h1
    h1.textContent = '';

    // Typing animation parameters
    const duration = 3000; // 7 seconds
    const charCount = fullText.length;
    const delayPerChar = duration / charCount;
    let currentIndex = 0;
    let typedText = '';

    // Text positions for span insertion
    const beforeSpan = 'Everything Your Business Needs to ';

    function typeCharacter() {
      if (currentIndex < fullText.length) {
        typedText = fullText.substring(0, currentIndex + 1);

        // Rebuild HTML with the span in the right place
        if (currentIndex + 1 <= beforeSpan.length) {
          // Still typing before the span
          h1.textContent = typedText;
        } else {
          // Now we're in the "Grow." part
          const beforeText = beforeSpan;
          const afterText = typedText.substring(beforeSpan.length);
          h1.innerHTML = beforeText + '<span style="background-color: #ffffff;">' + afterText + '</span>';
        }

        currentIndex++;
        setTimeout(typeCharacter, delayPerChar);
      }
    }

    // Start typing animation
    typeCharacter();
  });
})();

// Sticky navigation and mobile menu close after choosing a section.
const nav = document.getElementById('mainNav');
if (nav) {
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20));
}

document.querySelectorAll('#navMenu .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Lightweight reveal-on-scroll motion; respects reduced-motion preferences.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Back to Top Button
document.addEventListener('DOMContentLoaded', () => {
  let backToTopBtn = document.getElementById('backToTop');

  // Create button if it doesn't exist
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';

    // Find footer and append button to footer-bottom
    const footerBottom = document.querySelector('.footer-bottom');
    if (footerBottom) {
      footerBottom.appendChild(backToTopBtn);
    }
  }

  if (backToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    });

    // Smooth scroll to top
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    // Initial state
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.transition = 'opacity 0.3s ease';
    backToTopBtn.style.pointerEvents = 'none';
  }
});

// Apply site configuration to the page
function applySiteConfig() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.href = `tel:${cfg.phone.replace(/\s+/g, "")}`;
  });
  document.querySelectorAll("[data-phone-text]").forEach((el) => {
    el.textContent = cfg.phone;
  });
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.href = `https://wa.me/${cfg.whatsapp}`;
  });
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.href = `mailto:${cfg.email}`;
  });
}

document.addEventListener("partials:loaded", applySiteConfig);
document.addEventListener("DOMContentLoaded", applySiteConfig);

// Demo-only form behavior. Connect these forms to a CRM/API/email service before launch.
function demoForm(formId, messageId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const message = document.getElementById(messageId);
    if (message) {
      message.style.display = 'block';
    }
    form.reset();
  });
}

demoForm('contactForm', 'formMessage');

// Set footer year dynamically
document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Button Hover Animation with GSAP and optional SplitText
class HoverBtn {
  constructor(btn) {
    this.button = btn;
    this.textSpan = btn.querySelector('.js-button__text');
    this.hoverSpan = btn.querySelector('.js-button__hover');

    if (!this.textSpan || !this.hoverSpan) return;

    this.duration = 0.6;
    this.ease = 'power2.inOut';

    // Try to use SplitText if available, otherwise use simple animation
    if (typeof SplitText !== 'undefined') {
      this.initSplitText();
      this.useSplitText = true;
    } else {
      this.useSplitText = false;
    }

    this.initAnimation();
  }

  initSplitText() {
    try {
      this.split = new SplitText(this.textSpan, { type: 'chars' });
      this.splitHover = new SplitText(this.hoverSpan, { type: 'chars' });
    } catch (e) {
      this.useSplitText = false;
    }
  }

  initAnimation() {
    this.button.addEventListener('mouseenter', () => this.playHoverAnimation());
    this.button.addEventListener('mouseleave', () => this.playReverseAnimation());
  }

  playHoverAnimation() {
    const tl = gsap.timeline();

    if (this.useSplitText && this.split && this.splitHover) {
      // Animate with split text (character by character)
      this.split.chars.forEach((char, i) => {
        tl.to(char, {
          duration: this.duration,
          y: -30 + Math.random() * -20,
          opacity: 0,
          ease: this.ease
        }, 0 + i * 0.05);
      });

      this.splitHover.chars.forEach((char, i) => {
        gsap.set(char, { y: 30, opacity: 0 });
        tl.to(char, {
          duration: this.duration,
          y: 0,
          opacity: 1,
          ease: this.ease
        }, 0 + i * 0.05);
      });
    } else {
      // Fallback: simple text color and transform animation
      tl.to(this.textSpan, {
        duration: this.duration,
        y: -20,
        opacity: 0,
        ease: this.ease
      }, 0);

      tl.to(this.hoverSpan, {
        duration: this.duration,
        y: 0,
        opacity: 1,
        ease: this.ease
      }, 0);
    }
  }

  playReverseAnimation() {
    const tl = gsap.timeline();

    if (this.useSplitText && this.split && this.splitHover) {
      // Reverse animate with split text
      this.split.chars.forEach((char, i) => {
        tl.to(char, {
          duration: this.duration,
          y: 0,
          opacity: 1,
          ease: this.ease
        }, 0 + i * 0.05);
      });

      this.splitHover.chars.forEach((char, i) => {
        tl.to(char, {
          duration: this.duration,
          y: 30,
          opacity: 0,
          ease: this.ease
        }, 0 + i * 0.05);
      });
    } else {
      // Fallback: reverse simple animation
      tl.to(this.textSpan, {
        duration: this.duration,
        y: 0,
        opacity: 1,
        ease: this.ease
      }, 0);

      tl.to(this.hoverSpan, {
        duration: this.duration,
        y: -20,
        opacity: 0,
        ease: this.ease
      }, 0);
    }
  }
}

// Initialize button animations
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.js-button').forEach(btn => {
    new HoverBtn(btn);
  });
});

// Chatbot Widget Functionality
document.addEventListener('DOMContentLoaded', () => {
  const chatbotBtn = document.getElementById('chatbotBtn');
  const chatbotPanel = document.getElementById('chatbotPanel');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSend = document.getElementById('chatbotSend');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (!chatbotBtn) return;

  // Toggle chat panel
  chatbotBtn.addEventListener('click', () => {
    chatbotPanel.classList.toggle('active');
    chatbotBtn.classList.toggle('active');
    if (chatbotPanel.classList.contains('active')) {
      chatbotInput?.focus();
    }
  });

  // Close chat panel
  chatbotClose.addEventListener('click', () => {
    chatbotPanel.classList.remove('active');
    chatbotBtn.classList.remove('active');
  });

  // Tab Switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');

      // Remove active class from all tabs and contents
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked tab and corresponding content
      btn.classList.add('active');
      const tabContent = document.getElementById(`${tabName}-tab`);
      if (tabContent) {
        tabContent.classList.add('active');

        // Focus input if chat tab
        if (tabName === 'chat' && chatbotInput) {
          setTimeout(() => chatbotInput.focus(), 100);
        }
      }
    });
  });

  // Chatbot Knowledge Base with Smart Responses
  const chatbotKnowledge = {
    allProducts: '🎯 <strong>Our Products:</strong><br><br>✨ <strong>LeadBox</strong> - Turn more leads into customers. Automatic enquiry tracking, team follow-up reminders, no lead falls through. Plans: Basic (₹9,999/yr), Pro (₹19,999/yr), Business (₹29,999/yr)<br><br>📱 <strong>Easy Ordering System</strong> - Take online orders without a website. Customers order via WhatsApp/link, payments processed securely. Perfect for restaurants, bakeries, services.<br><br>⭐ <strong>Review Box</strong> - Turn customers into 5-star reviews. Automated WhatsApp requests after purchases, reviews displayed on Google & website.<br><br>🎨 <strong>Flyer Box</strong> - Professional marketing graphics created by our team & delivered in minutes. Marketing posts, social media content, product visuals.',

    allServices: '🔧 <strong>Our Services:</strong><br><br>🔄 <strong>Digital Transformation</strong> - Replace manual processes with smart systems. Legacy system migration, workflow automation, process optimization, digital-first strategy.<br><br>🌐 <strong>Website Development</strong> - Fast, mobile-first, SEO-optimized websites built to convert. E-commerce stores, landing pages, progressive web apps.<br><br>💻 <strong>Software Development</strong> - Custom, scalable solutions. CRM systems, ERP platforms, automation tools, AI integrations, mobile apps.<br><br>📈 <strong>Digital Marketing</strong> - Data-driven SEO, local search optimization, paid campaigns, reputation management, content strategy.<br><br>👥 <strong>Development Outsourcing</strong> - Extend your team with vetted developers, designers, QA engineers, project managers.',

    pricingCTA: '<div style="text-align: center;"><strong style="font-size: 16px;">💰 Let\'s Discuss Your Investment</strong></div><br>Our pricing is customized based on your project scope, complexity, and timeline. Every business is unique.<br><br><strong>What we offer:</strong><br>• Custom quotes for projects<br>• Flexible payment plans<br>• ROI-focused solutions<br>• Transparent pricing breakdown<br><br><button class="chatbot-cta-btn" onclick="window.location.href=\'./contact.html\'; return false;">📋 Go to Contact Form</button>',

    products: {
      leadbox: '🎯 <strong>LeadBox</strong> - Turn more leads into customers. Automatic enquiry tracking, smart follow-up reminders, never miss a lead again.<br><br>Plans: Basic (₹9,999/yr) | Pro (₹19,999/yr) | Business (₹29,999/yr)<br><br><button class="chatbot-cta-btn" onclick="window.location.href=\'./leadbox.html\'; return false;">📋 View LeadBox Plans</button>',
      ordering: '📱 <strong>Easy Ordering System</strong> - Take online orders without a website. Customers order via WhatsApp or web link, get real-time notifications and payment confirmations. Perfect for restaurants, shops, and service providers.<br><br><button class="chatbot-cta-btn" onclick="window.location.href=\'./contact.html\'; return false;">💬 Ask About Easy Ordering</button>',
      'review': '⭐ <strong>Review Box</strong> - Turn customers into 5-star reviews. Automated WhatsApp review requests after purchases. Reviews displayed on Google, your website, and social media. Boost credibility and search ranking.<br><br><button class="chatbot-cta-btn" onclick="window.location.href=\'./contact.html\'; return false;">💬 Learn More About Review Box</button>',
      'flyer': '🎨 <strong>Flyer Box</strong> - Professional marketing graphics designed and delivered by our team. Social media posts, product images, marketing flyers, and promotional content. Ready to use in 24-48 hours.<br><br><button class="chatbot-cta-btn" onclick="window.location.href=\'./contact.html\'; return false;">🎨 Get Design Services</button>'
    },

    services: {
      'digital transformation': '🔄 <strong>Digital Transformation</strong> - Modernize your business. Replace manual processes with smart systems, migrate legacy software to cloud, automate workflows, and improve efficiency. Typical ROI: 40-60% cost savings.',
      'website': '🌐 <strong>Website Development</strong> - Fast, mobile-first, SEO-optimized websites built to convert. We build business websites, e-commerce stores, landing pages, and progressive web apps that bring results.',
      'software': '💻 <strong>Custom Software Development</strong> - Custom, scalable solutions built for your business. CRM, ERP, automation tools, mobile apps, AI integrations, and more. We design, build, and support your success.',
      'marketing': '📈 <strong>Digital Marketing</strong> - Data-driven SEO, local search, AI optimization, paid campaigns, content strategy, and reputation management. Bring quality traffic and convert visitors into customers.',
      'outsourcing': '👥 <strong>Development Outsourcing</strong> - Extend your team with vetted developers, designers, and engineers. Full-stack, frontend, backend, DevOps, QA, and more. Flexible, scalable, and managed for you.'
    },

    company: {
      about: '🏢 <strong>About SourceIO</strong><br><br>We\'re a digital growth partner based in Pune, India. Since 2018, we\'ve helped 200+ businesses across startups to enterprises transform, grow, and scale.<br><br><strong>Our mission:</strong> Make world-class digital solutions accessible to every business, regardless of size or budget.<br><br><strong>What we\'re known for:</strong><br>• End-to-end solutions (strategy to launch)<br>• Long-term partnerships (not one-off projects)<br>• 90% client retention<br>• Transparent, honest communication<br>• 5+ years industry experience',
      experience: '📊 <strong>Our Track Record</strong><br><br>✅ <strong>5+ years</strong> in business<br>✅ <strong>200+ businesses</strong> transformed<br>✅ <strong>100+ solutions</strong> delivered<br>✅ <strong>90% retention</strong> rate<br>✅ <strong>₹10M+</strong> in client ROI generated<br>✅ <strong>500+</strong> successful projects<br><br><strong>Industries:</strong> Startups, SMBs, Real Estate, Automobiles, Professional Services, Retail, Education, Technology',
      team: '👨‍💼 <strong>One Team. One Direction.</strong><br><br>At SourceIO, we work as an extension of your team, not external consultants. Our team combines:<br><br>• <strong>Strategy:</strong> Business consultants who understand your goals<br>• <strong>Technology:</strong> Expert developers who build scalable solutions<br>• <strong>Marketing:</strong> Growth experts who drive results<br><br><strong>Our working style:</strong><br>• Transparent communication<br>• Regular updates & demos<br>• Your goals = Our goals<br>• Long-term partnership mindset<br>• Continuous improvement & learning',
      roadmap: '🛣️ <strong>Industries We Serve</strong><br><br>We have deep expertise across multiple industries:<br><br>📍 <strong>Startups</strong> - From idea to MVP to scale<br>🏢 <strong>SMBs</strong> - Modernization & growth<br>🏠 <strong>Real Estate</strong> - CRM, websites, lead management<br>🚗 <strong>Automobiles</strong> - Inventory, dealer systems<br>⚖️ <strong>Professional Services</strong> - Automation, client portals<br>🛍️ <strong>Retail & E-commerce</strong> - Stores, ordering, analytics<br>📚 <strong>Education</strong> - LMS, student portals, online courses<br>💻 <strong>Technology</strong> - SaaS products, APIs, platforms'
    }
  };

  // Smart Bot Response Function
  function getBotResponse(userMessage) {
    const msg = userMessage.toLowerCase();

    // PRICING PRIORITY - Always offer CTA for pricing
    if (msg.includes('price') || msg.includes('pricing') || msg.includes('cost') || msg.includes('how much') || msg.includes('investment')) {
      return chatbotKnowledge.pricingCTA;
    }

    // ALL PRODUCTS (without specific product)
    if ((msg.includes('product') || msg.includes('products')) &&
        !msg.includes('leadbox') && !msg.includes('ordering') && !msg.includes('review') && !msg.includes('flyer')) {
      return chatbotKnowledge.allProducts;
    }

    // ALL SERVICES (without specific service)
    if ((msg.includes('service') || msg.includes('services')) &&
        !msg.includes('digital transformation') && !msg.includes('website') && !msg.includes('software') && !msg.includes('marketing') && !msg.includes('outsourcing')) {
      return chatbotKnowledge.allServices;
    }

    // SPECIFIC PRODUCTS
    if (msg.includes('leadbox')) return chatbotKnowledge.products.leadbox;
    if (msg.includes('ordering') || msg.includes('order system')) return chatbotKnowledge.products.ordering;
    if (msg.includes('review')) return chatbotKnowledge.products['review'];
    if (msg.includes('flyer')) return chatbotKnowledge.products['flyer'];

    // SPECIFIC SERVICES
    if (msg.includes('digital transformation') || msg.includes('transformation'))
      return chatbotKnowledge.services['digital transformation'];
    if (msg.includes('website') || msg.includes('web dev') || msg.includes('web development') || msg.includes('website development'))
      return chatbotKnowledge.services['website'];
    if (msg.includes('software') || msg.includes('custom software') || msg.includes('app') || msg.includes('application'))
      return chatbotKnowledge.services['software'];
    if (msg.includes('marketing') || msg.includes('seo') || msg.includes('digital marketing'))
      return chatbotKnowledge.services['marketing'];
    if (msg.includes('outsourcing') || msg.includes('outsource') || msg.includes('developer') || msg.includes('team'))
      return chatbotKnowledge.services['outsourcing'];

    // COMPANY INFO
    if (msg.includes('about') || msg.includes('who are you') || msg.includes('company') || msg.includes('sourceio'))
      return chatbotKnowledge.company.about;
    if (msg.includes('experience') || msg.includes('track record'))
      return chatbotKnowledge.company.experience;
    if (msg.includes('team'))
      return chatbotKnowledge.company.team;
    if (msg.includes('roadmap') || msg.includes('industry'))
      return chatbotKnowledge.company.roadmap;

    // DEFAULT - Invite clarification
    const defaults = [
      'Thanks for reaching out! 😊 To help you better, are you interested in our <strong>services</strong>, <strong>products</strong>, or <strong>company info</strong>?',
      'Great question! 🎯 Are you looking for details on our services, products, or pricing?',
      'I\'d love to help! 💡 Are you curious about our services, products, or want to know more about us?'
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  // Send message
  function sendMessage() {
    const message = chatbotInput.value.trim();
    if (!message) return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(userMsg);

    // Clear input
    chatbotInput.value = '';

    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Generate intelligent bot response
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'message bot-message';
      const response = getBotResponse(message);
      botMsg.innerHTML = `<p>${response}</p>`;
      chatbotMessages.appendChild(botMsg);

      // Enable button functionality in the response
      const buttons = botMsg.querySelectorAll('.chatbot-cta-btn');
      buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          const href = this.getAttribute('onclick');
          if (href && href.includes('window.location.href')) {
            const url = href.match(/'([^']+)'/)[1];
            // Determine the full path based on current page
            const currentPath = window.location.pathname;
            const basePath = currentPath.substring(0, currentPath.lastIndexOf('/'));
            window.location.href = basePath + '/' + url;
          }
        });
      });

      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 600);
  }

  if (chatbotSend) {
    chatbotSend.addEventListener('click', sendMessage);
  }

  if (chatbotInput) {
    chatbotInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }

  // FAQ Question Handlers
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const isActive = this.classList.contains('active');

      // Remove active class from all questions
      faqQuestions.forEach(q => {
        q.classList.remove('active');
        const answer = q.nextElementSibling;
        if (answer) {
          answer.classList.remove('show');
        }
      });

      // Add active class and show answer if not already active
      if (!isActive) {
        this.classList.add('active');
        const answer = this.nextElementSibling;
        if (!answer) {
          // Create answer element if it doesn't exist
          const answerDiv = document.createElement('div');
          answerDiv.className = 'faq-answer show';
          const answerText = this.getAttribute('data-answer');
          answerDiv.innerHTML = `<p>${answerText}</p>`;
          this.parentNode.appendChild(answerDiv);
        } else {
          answer.classList.add('show');
        }
      }
    });

    // Create answer div if data-answer exists
    const answerText = question.getAttribute('data-answer');
    if (answerText && !question.nextElementSibling?.classList.contains('faq-answer')) {
      const answerDiv = document.createElement('div');
      answerDiv.className = 'faq-answer';
      answerDiv.innerHTML = `<p>${answerText}</p>`;
      question.parentNode.appendChild(answerDiv);
    }
  });

  // Form Submission Handler
  const infoForm = document.querySelector('.info-form');
  if (infoForm) {
    const submitBtn = infoForm.querySelector('.btn-submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const inputs = infoForm.querySelectorAll('.form-input');
        let allFilled = true;

        inputs.forEach(input => {
          if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#ff6b6b';
          } else {
            input.style.borderColor = '';
          }
        });

        if (!allFilled) {
          alert('Please fill in all fields!');
          return;
        }

        // Get form data
        const companyName = infoForm.querySelector('input[placeholder="Your company name"]')?.value || '';
        const yourName = infoForm.querySelector('input[placeholder="Your full name"]')?.value || '';
        const email = infoForm.querySelector('input[placeholder="your@email.com"]')?.value || '';
        const service = infoForm.querySelector('select')?.value || '';
        const message = infoForm.querySelector('textarea')?.value || '';

        // Show success message
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Request Sent!';
        submitBtn.style.background = '#10b981';

        // Log the data (in production, send to server)
        console.log({
          companyName,
          yourName,
          email,
          service,
          message,
          timestamp: new Date().toISOString()
        });

        // Reset form after 2 seconds
        setTimeout(() => {
          inputs.forEach(input => input.value = '');
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
        }, 2000);
      });
    }
  }
});

// Mobile Slider for Services and Products
document.addEventListener('DOMContentLoaded', () => {
  // Services Slider
  const servicesPrev = document.getElementById('servicesPrev');
  const servicesNext = document.getElementById('servicesNext');
  const serviceSlider = document.querySelector('.service-slider');

  if (servicesPrev && servicesNext && serviceSlider) {
    servicesPrev.addEventListener('click', () => {
      serviceSlider.scrollBy({ left: -320, behavior: 'smooth' });
    });

    servicesNext.addEventListener('click', () => {
      serviceSlider.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }

  // Products Slider
  const productsPrev = document.getElementById('productsPrev');
  const productsNext = document.getElementById('productsNext');
  const productSlider = document.querySelector('.product-slider');

  if (productsPrev && productsNext && productSlider) {
    productsPrev.addEventListener('click', () => {
      productSlider.scrollBy({ left: -320, behavior: 'smooth' });
    });

    productsNext.addEventListener('click', () => {
      productSlider.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }
});
