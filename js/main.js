/**
 * ==========================================================================
 * PALMS COUTURE — CRITICAL VIEWPORT INTERACTIONS
 * Accra, Ghana — "Good Grooming, Our Hallmark"
 *
 * Designed with premium micro-interactions, viewport intersection triggers,
 * and high-fidelity custom events matching senior-agency guidelines.
 * ==========================================================================
 */

(function () {
  'use strict';

  // Wait for document to load completely
  document.addEventListener('DOMContentLoaded', () => {
    initLuxuryInteractions();
  });

  function initLuxuryInteractions() {
    initCustomCursor();
    initScrollShrinkNav();
    initMobileMenuOverlay();
    initServiceMarqueePause();
    initPricingTabSwitcher();
    initScrollReveal();
    initSmoothAnchorScrolling();
    initWhatsAppFormCompiler();
    initMakorLinkTree();
    initShowcaseFilters();
  }

  /* ── 1. Custom Magnetized Cursor ────────────────────────── */
  function initCustomCursor() {
    const cursor = document.createElement('div');
    const ring = document.createElement('div');
    
    cursor.className = 'cursor';
    ring.className = 'cursor-ring';
    
    document.body.appendChild(cursor);
    document.body.appendChild(ring);
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let isHidden = true;

    document.addEventListener('mousemove', (e) => {
      if (isHidden) {
        cursor.style.opacity = '1';
        ring.style.opacity = '1';
        isHidden = false;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Fine-grained absolute position for inner dot
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      ring.style.opacity = '0';
      isHidden = true;
    });

    // Lag parameter for the outer tracking ring
    const renderRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(renderRing);
    };
    requestAnimationFrame(renderRing);

    // Apply interactive hover state classes
    const hoverTargets = document.querySelectorAll(
      'a, button, select, input, textarea, .p-tab, [role="button"]'
    );
    
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering-link');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering-link');
      });
    });
  }

  /* ── 2. Navigation Shrink Metric ───────────────────────── */
  function initScrollShrinkNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    const handleScroll = () => {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger immediately in case page loads down scrolled
    handleScroll();
  }

  /* ── 3. High-Quality Hamburger overlay Menu ──────────────── */
  function initMobileMenuOverlay() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.contains('open');
      
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu when clicking navigation links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu on ESC key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    function openMobileMenu() {
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-label', 'Close menu');
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden'; // stop double scrolling
    }

    function closeMobileMenu() {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-label', 'Open menu');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ── 4. Marquee Loop Pause Trigger ─────────────────────── */
  function initServiceMarqueePause() {
    const marqueeTrack = document.querySelector('.marquee-track');
    if (!marqueeTrack) return;

    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });

    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

  /* ── 5. Modular Tab Panel Switcher ─────────────────────── */
  function initPricingTabSwitcher() {
    const tabs = document.querySelectorAll('.p-tab');
    const panels = document.querySelectorAll('.p-panel');
    if (tabs.length === 0 || panels.length === 0) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');
        if (!targetId) return;

        // Reset all states
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        panels.forEach((p) => {
          p.classList.remove('active');
          p.style.display = 'none';
        });

        // Set current active states
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        
        const targetPanel = document.getElementById(`tab-${targetId}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
          targetPanel.style.display = 'block';
          
          // Re-trigger scroll reveal offsets inside freshly opened panel
          const panelReveals = targetPanel.querySelectorAll('.reveal');
          panelReveals.forEach((el) => {
            el.classList.add('visible');
          });
        }
      });
    });
  }

  /* ── 6. Advanced Viewport Scroll Transition Tracker ────── */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    if ('IntersectionObserver' in window) {
      const ioOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Unobserve to retain state and avoid computational noise
          }
        });
      }, ioOptions);

      revealElements.forEach((el) => {
        observer.observe(el);
      });
    } else {
      // Fallback for extreme cases
      revealElements.forEach((el) => el.classList.add('visible'));
    }
  }

  /* ── 7. Luxury Friction Anchor Scroll ──────────────────── */
  function initSmoothAnchorScrolling() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    
    anchors.forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        
        const targetElement = document.getElementById(id.substring(1));
        if (targetElement) {
          e.preventDefault();
          this.blur();
          
          // Subtract nav padding offset to guarantee pristine aesthetic framing
          const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
          
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ── 8. Form Data Validation & WhatsApp Direct Protocol ── */
  function initWhatsAppFormCompiler() {
    const submitBtn = document.getElementById('form-submit');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('f-name');
      const phoneInput = document.getElementById('f-phone');
      const serviceSelect = document.getElementById('f-service');
      const detailsText = document.getElementById('f-details');

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const serviceVal = serviceSelect ? serviceSelect.value : '';
      const detailsVal = detailsText ? detailsText.value.trim() : '';

      // Strict client-side verification
      if (!nameVal) {
        alert('We kindly require your name to begin personalizing your design file.');
        if (nameInput) nameInput.focus();
        return;
      }

      if (!phoneVal) {
        alert('Please supply a reference contact number.');
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (!serviceVal) {
        alert('Kindly select one of our 24 atelier categories to match your request.');
        if (serviceSelect) serviceSelect.focus();
        return;
      }

      // Elegant formatted message markup builder
      let message = `👑 *NEW CONSULTATION ORDER — PALMS COUTURE* 👑\n`;
      message += `--------------------------------------------------\n\n`;
      message += `👤 *Client Name:* ${nameVal}\n`;
      message += `📞 *Reference Contact:* ${phoneVal}\n`;
      message += `✨ *Requested Specialty:* ${serviceVal}\n\n`;
      
      if (detailsVal) {
        message += `📝 *Client Design Directives:*\n_"${detailsVal}"_\n\n`;
      } else {
        message += `📝 *Client Design Directives:* [None Provided, request follow-up consultation]\n\n`;
      }
      
      message += `--------------------------------------------------\n`;
      message += `✨ _Submitted from Palms Couture Portfolio Suite_ ✨`;

      // Formatted international mobile WhatsApp URL
      const finalURL = `https://wa.me/233246841906?text=${encodeURIComponent(message)}`;
      
      // Secure opening routine
      const secureWindow = window.open(finalURL, '_blank');
      if (secureWindow) {
        secureWindow.opener = null;
      }
    });
  }

  /* ── 9. Makor Studio Link Tree Interactions ─────────────── */
  function initMakorLinkTree() {
    const link = document.getElementById('makor-link');
    const modal = document.getElementById('makor-modal');
    const closeBtn = document.getElementById('makor-close');

    if (!link || !modal || !closeBtn) return;

    // Show modal on click
    link.addEventListener('click', (e) => {
      e.preventDefault();
      modal.style.display = 'flex';
      setTimeout(() => {
        const dialog = modal.querySelector('div');
        if (dialog) dialog.style.transform = 'scale(1)';
      }, 10);
    });

    // Hide function with scale out animation
    const closeModal = () => {
      const dialog = modal.querySelector('div');
      if (dialog) dialog.style.transform = 'scale(0.95)';
      setTimeout(() => {
        modal.style.display = 'none';
      }, 150);
    };

    // Hide modal on close button click
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });

    // Hide modal if clicked outside the box
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  /* ── 10. Showcase Gallery Filter Controls ──────────────── */
  function initShowcaseFilters() {
    const filterButtons = document.querySelectorAll('.showcase-filter-btn');
    const showcaseCards = document.querySelectorAll('.showcase-card');

    if (filterButtons.length === 0 || showcaseCards.length === 0) return;

    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        showcaseCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px) scale(0.95)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

})();
