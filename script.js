/* ---------- MODERN JAVASCRIPT WITH BEST PRACTICES ---------- */

// Utility functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Debounce function for performance
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/* ---------- NAVIGATION FUNCTIONALITY ---------- */
class Navigation {
  constructor() {
    this.toggleBtn = $('.nav__toggle');
    this.navLinks = $('.nav__links');
    this.navItems = $$('.nav__links a');
    this.init();
  }

  init() {
    if (this.toggleBtn && this.navLinks) {
      this.toggleBtn.addEventListener('click', this.handleToggle.bind(this));
      this.navItems.forEach(link => {
        link.addEventListener('click', this.handleLinkClick.bind(this));
      });
    }
  }

  handleToggle() {
    this.navLinks.classList.toggle('open');
    this.toggleBtn.setAttribute('aria-expanded', 
      this.navLinks.classList.contains('open')
    );
  }

  handleLinkClick() {
    this.navLinks.classList.remove('open');
    this.toggleBtn.setAttribute('aria-expanded', 'false');
  }
}

/* ---------- SCROLL ANIMATIONS ---------- */
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    this.init();
  }

  init() {
    this.createObserver();
    this.observeElements();
    this.initParallax();
  }

  createObserver() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          // Unobserve after animation to improve performance
          this.observer.unobserve(entry.target);
        }
      });
    }, this.observerOptions);
  }

  observeElements() {
    // Disable animations for all elements except hero and nav
    // Empty observer - no elements will be animated
    // Hero and nav animations are handled separately
  }

  initParallax() {
    // Parallax effect removed for better section spacing control
  }
}

/* ---------- SMOOTH SCROLLING ---------- */
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    $$('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', this.handleClick.bind(this));
    });
  }

  handleClick(e) {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    const targetElement = $(targetId);
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }
}

/* ---------- PERFORMANCE OPTIMIZATIONS ---------- */
class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
  }

  lazyLoadImages() {
    const images = $$('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  preloadCriticalResources() {
    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Playfair+Display:wght@600&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
  }
}

/* ---------- ACCESSIBILITY ENHANCEMENTS ---------- */
class AccessibilityEnhancer {
  constructor() {
    this.init();
  }

  init() {
    this.handleKeyboardNavigation();
    this.addFocusIndicators();
    this.improveScreenReaderSupport();
  }

  handleKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openNav = $('.nav__links.open');
        if (openNav) {
          openNav.classList.remove('open');
          $('.nav__toggle')?.focus();
        }
      }
    });
  }

  addFocusIndicators() {
    const style = document.createElement('style');
    style.textContent = `
      .focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
    `;
    document.head.appendChild(style);
  }

  improveScreenReaderSupport() {
    // Add aria-labels to interactive elements
    $$('.contact-card').forEach((card, index) => {
      const method = card.querySelector('h3')?.textContent;
      card.setAttribute('aria-label', `Contact via ${method}`);
    });
  }
}

/* ---------- INITIALIZATION ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  new Navigation();
  new ScrollAnimations();
  new SmoothScroll();
  new PerformanceOptimizer();
  new AccessibilityEnhancer();

  // Add loading complete class for CSS animations
  document.body.classList.add('loaded');
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    document.body.classList.add('paused');
  } else {
    document.body.classList.remove('paused');
  }
});