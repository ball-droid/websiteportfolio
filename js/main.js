/**
 * main.js - Main Application Entry Point
 * Initializes all modules when DOM is ready
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Portfolio website loaded!');

    // Initialize all modules
    try {
        Navbar.init();
        console.log('✅ Navbar initialized');
    } catch (e) {
        console.error('❌ Navbar init failed:', e);
    }

    try {
        TypingEffect.init();
        console.log('✅ Typing effect initialized');
    } catch (e) {
        console.error('❌ Typing effect init failed:', e);
    }

    try {
        ScrollAnimations.init();
        console.log('✅ Scroll animations initialized');
    } catch (e) {
        console.error('❌ Scroll animations init failed:', e);
    }

    try {
        Skills.init();
        console.log('✅ Skills initialized');
    } catch (e) {
        console.error('❌ Skills init failed:', e);
    }

    try {
        Portfolio.init();
        console.log('✅ Portfolio initialized');
    } catch (e) {
        console.error('❌ Portfolio init failed:', e);
    }

    try {
        Contact.init();
        console.log('✅ Contact form initialized');
    } catch (e) {
        console.error('❌ Contact form init failed:', e);
    }

    // Add page load animation
    document.body.classList.add('loaded');

    // Preloader removal (if needed)
    const preloader = Utils.$('#preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.remove(), 500);
        }, 500);
    }

    console.log('🎉 All modules initialized successfully!');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = 'Come back! 👋 | Portfolio';
    } else {
        document.title = 'Portofolio Personal | Backend & AI/ML Engineer';
    }
});
