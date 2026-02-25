/**
 * skills.js - Skills Module
 * Handles skill tag animations (no progress bars)
 */

const Skills = (() => {
    /**
     * Initialize skills - no progress bars needed, animations handled by scroll-animations.js
     */
    function init() {
        // Skills are now tag-based, animated via CSS scroll animations
        // No progress bar logic needed
    }

    function destroy() {
        // Nothing to clean up
    }

    return { init, destroy };
})();
