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

/* ---------- VIDEO MODAL FUNCTIONALITY ---------- */
function openVideoModal(videoSrc) {
    // Pause all event videos to reduce lag
    const allEventVideos = document.querySelectorAll('.event-item video');
    allEventVideos.forEach(video => {
        video.pause();
    });
    
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    modalVideo.src = videoSrc;
    modal.style.display = 'flex';
    modalVideo.play();
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
    
    // Resume playing visible event videos
    const allEventVideos = document.querySelectorAll('.event-item video');
    allEventVideos.forEach(video => {
        const rect = video.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
            video.play().catch(e => console.log('Video resume failed:', e));
        }
    });
}

// Close modal when clicking outside the video
document.addEventListener('click', (e) => {
  const modal = document.getElementById('videoModal');
  if (e.target === modal) {
    closeVideoModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeVideoModal();
  }
});

/* ---------- BRAND SHOOT GALLERY FUNCTIONALITY ---------- */
function initializeBrandShoot() {
    const buttons = document.querySelectorAll('.brand-btn');
    const galleries = document.querySelectorAll('.brand-gallery');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove active class from all buttons
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all galleries
            galleries.forEach(gallery => {
                gallery.classList.remove('active');
            });
            
            // Show target gallery immediately
            const targetGallery = document.getElementById(target);
            if (targetGallery) {
                targetGallery.classList.add('active');
                
                // Adjust container height based on gallery type
                const galleryContainer = document.querySelector('.brand-shoot-gallery');
                if (target === 'hair-gallery') {
                    galleryContainer.style.minHeight = '400px';
                } else {
                    galleryContainer.style.minHeight = '600px';
                }
            }
        });
    });
    
    // Add click event listeners to all brand images using event delegation
     const brandShootSection = document.querySelector('.brand-shoot');
     if (brandShootSection) {
         brandShootSection.addEventListener('click', function(e) {
             if (e.target.matches('.brand-image img')) {
                 openBrandImageModal(e.target.src, e.target.alt);
             }
         });
     }
    
    // Show makeup gallery by default
    if (buttons.length > 0) {
        buttons[0].click();
    }
}

/* ---------- BRAND IMAGE MODAL FUNCTIONALITY ---------- */
function openBrandImageModal(imageSrc, imageAlt) {
    const modal = document.getElementById('brand-image-modal');
    const modalImage = document.getElementById('brand-modal-image');
    
    modalImage.src = imageSrc;
    modalImage.alt = imageAlt;
    modal.classList.add('active');
    
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';
}

function closeBrandImageModal() {
    const modal = document.getElementById('brand-image-modal');
    modal.classList.remove('active');
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside the image
document.addEventListener('click', (e) => {
    const modal = document.getElementById('brand-image-modal');
    if (e.target === modal) {
        closeBrandImageModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBrandImageModal();
    }
});

/* ---------- STATS COUNT-UP ANIMATION ---------- */
function initializeStatsCountUp() {
    const statsNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseFloat(target.getAttribute('data-target'));
                const isDecimal = target.hasAttribute('data-decimal');
                animateCountUp(target, finalValue, isDecimal);
                statsObserver.unobserve(target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statsNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

function animateCountUp(element, target, isDecimal = false) {
    let current = 0;
    const increment = target / 60; // Adjust speed by changing divisor
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = isDecimal ? target.toFixed(2) : target;
            clearInterval(timer);
        } else {
            element.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
        }
    }, 25); // Update every 25ms
}

/* ---------- INITIALIZATION ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  new Navigation();
  new ScrollAnimations();
  new SmoothScroll();
  new PerformanceOptimizer();
  new AccessibilityEnhancer();
  initializeBrandShoot();
  initializeStatsCountUp();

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