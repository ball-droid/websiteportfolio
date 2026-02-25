/**
 * navbar.js - Navbar Module
 * Handles navigation behavior: scroll effects, active link, mobile menu
 */

const Navbar = (() => {
    const navbar = Utils.$('#navbar');
    const navToggle = Utils.$('#nav-toggle');
    const navMenu = Utils.$('#nav-menu');
    const navLinks = Utils.$$('.nav-link');
    const backToTop = Utils.$('#back-to-top');

    /**
     * Initialize navbar functionality
     */
    function init() {
        // Scroll handler for navbar background & back-to-top
        window.addEventListener('scroll', Utils.throttle(handleScroll, 50));

        // Mobile toggle
        if (navToggle) {
            navToggle.addEventListener('click', toggleMobileMenu);
        }

        // Nav links - smooth scroll & close mobile menu
        navLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                Utils.smoothScrollTo(targetId);
                closeMobileMenu();
            });
        });

        // Back to top button
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Close mobile menu on outside click
        document.addEventListener('click', (e) => {
            if (
                navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)
            ) {
                closeMobileMenu();
            }
        });

        // Close mobile menu on resize
        window.addEventListener('resize', Utils.debounce(() => {
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        }, 200));
    }

    /**
     * Handle scroll events for navbar and back-to-top
     */
    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top visibility
        if (backToTop) {
            if (scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        // Update active nav link
        updateActiveLink();
    }

    /**
     * Update the active navigation link based on scroll position
     */
    function updateActiveLink() {
        const sections = Utils.$$('section[id]');
        let currentSection = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Toggle mobile menu
     */
    function toggleMobileMenu() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    return { init };
})();
