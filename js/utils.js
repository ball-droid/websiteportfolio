/**
 * utils.js - Utility Functions Module
 * Reusable helper functions used across the application
 */

const Utils = (() => {
    /**
     * Debounce function to limit how often a function fires
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in ms
     * @returns {Function}
     */
    function debounce(func, wait = 100) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    /**
     * Throttle function to limit execution rate
     * @param {Function} func - Function to throttle
     * @param {number} limit - Limit in ms
     * @returns {Function}
     */
    function throttle(func, limit = 100) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => (inThrottle = false), limit);
            }
        };
    }

    /**
     * Select a single element
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element
     * @returns {Element|null}
     */
    function $(selector, parent = document) {
        return parent.querySelector(selector);
    }

    /**
     * Select all matching elements
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element
     * @returns {NodeList}
     */
    function $$(selector, parent = document) {
        return parent.querySelectorAll(selector);
    }

    /**
     * Check if element is in viewport
     * @param {Element} el - Element to check
     * @param {number} threshold - Visibility threshold (0-1)
     * @returns {boolean}
     */
    function isInViewport(el, threshold = 0.1) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= 0;
    }

    /**
     * Smooth scroll to element
     * @param {string} targetId - Target element ID
     */
    function smoothScrollTo(targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    }

    return {
        debounce,
        throttle,
        $,
        $$,
        isInViewport,
        smoothScrollTo,
    };
})();
