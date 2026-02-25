/**
 * portfolio.js - Portfolio Module
 * Handles portfolio card interactions (no filters)
 */

const Portfolio = (() => {
    const portfolioCards = Utils.$$('.portfolio-card');

    /**
     * Initialize portfolio functionality
     */
    function init() {
        setupCardHoverEffects();
    }

    /**
     * Add tilt hover effect to portfolio cards
     */
    function setupCardHoverEffects() {
        portfolioCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    return { init };
})();
