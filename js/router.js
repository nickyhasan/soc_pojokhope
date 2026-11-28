/* 
  School of Character (SoC) - Pojok Hope
  SPA ROUTER
*/

class AppRouter {
  constructor() {
    this.routes = {
      'home': 'page-home',
      'program': 'page-program',
      'tentang': 'page-tentang',
      'pendaftaran': 'page-pendaftaran',
      'login': 'page-login'
    };
    this.defaultRoute = 'home';
    
    // Bind event listener
    window.addEventListener('hashchange', () => this.handleRouting());
  }

  init() {
    // Initial routing call
    this.handleRouting();
  }

  handleRouting() {
    const hash = window.location.hash.substring(2); // Remove '#/'
    const targetRoute = this.routes[hash] ? hash : this.defaultRoute;
    
    this.navigateTo(targetRoute);
  }

  navigateTo(routeKey) {
    const targetId = this.routes[routeKey];
    
    // 1. Swap page containers
    Object.values(this.routes).forEach(id => {
      const pageEl = document.getElementById(id);
      if (pageEl) {
        pageEl.classList.remove('active');
      }
    });

    const activePage = document.getElementById(targetId);
    if (activePage) {
      activePage.classList.add('active');
    }

    // 2. Update navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#/${routeKey}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // 3. Close hamburger mobile menu if open
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && hamburger.classList.contains('active')) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }

    // 4. Scroll to top of the page smoothly
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // 5. Safe GSAP SPA Tab Transitions & ScrollTrigger refresh
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
      if (routeKey === 'home') {
        if (typeof window.initHomeAnimations === 'function') {
          window.initHomeAnimations();
        }
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
          requestAnimationFrame(() => {
            if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          });
        }
      } else if (activePage && ['program', 'tentang', 'pendaftaran'].includes(routeKey)) {
        const targets = activePage.querySelectorAll(
          '.section-title, .section-desc, .tentang-hero-text, .tentang-hero-image, ' +
          '.program-card, .outdoor-learning-section, .founder-card-large, ' +
          '.profile-content, .profile-media, .vision-card, .mission-card, ' +
          '.location-section, .mitra-logo-btn, .portal-card'
        );
        if (targets.length > 0) {
          gsap.fromTo(
            targets,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: 'power2.out',
              onStart: () => gsap.set(targets, { transition: 'none' }),
              onInterrupt: () => gsap.set(targets, { clearProps: 'all' }),
              clearProps: 'all',
              overwrite: 'auto'
            }
          );
        }
      }
    }
  }
}

// Export router instance
window.appRouter = new AppRouter();
