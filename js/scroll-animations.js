/**
 * scroll-animations.js - Scroll Animation Module
 * Handles intersection observer based scroll animations
 */

const ScrollAnimations = (() => {
    let observer;

    /**
     * Initialize scroll animations using IntersectionObserver
     */
    function init() {
        const animatedElements = Utils.$$('.animate-on-scroll');

        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(handleIntersection, {
                root: null,
                rootMargin: '0px 0px -80px 0px',
                threshold: 0.1,
            });

            animatedElements.forEach((el) => observer.observe(el));
        } else {
            // Fallback: show all elements immediately
            animatedElements.forEach((el) => el.classList.add('animated'));
        }
    }

    /**
     * Handle intersection changes
     * @param {IntersectionObserverEntry[]} entries
     */
    function handleIntersection(entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }

    /**
     * Add counter animation to number elements
     * @param {Element} el - Element containing the number
     * @param {number} target - Target number
     * @param {number} duration - Animation duration in ms
     */
    function animateCounter(el, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(start);
            }
        }, 16);
    }

    /**
     * Cleanup observer
     */
    function destroy() {
        if (observer) {
            observer.disconnect();
        }
    }

    return { init, animateCounter, destroy };
})();
