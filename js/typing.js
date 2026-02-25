/**
 * typing.js - Typing Effect Module
 * Creates a typewriter effect in the hero section
 */

const TypingEffect = (() => {
    const typedElement = Utils.$('#typed-text');
    const titles = [
        'Backend Developer',
        'AI/ML Engineer',
        'Mahasiswa Informatika',
        'Problem Solver',
        'Data Enthusiast',
    ];

    let currentTitleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    /**
     * Initialize the typing effect
     */
    function init() {
        if (typedElement) {
            type();
        }
    }

    /**
     * Main typing loop
     */
    function type() {
        const currentTitle = titles[currentTitleIndex];

        if (isDeleting) {
            // Remove characters
            typedElement.textContent = currentTitle.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 40;
        } else {
            // Add characters
            typedElement.textContent = currentTitle.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 80;
        }

        // If word is complete
        if (!isDeleting && currentCharIndex === currentTitle.length) {
            typingSpeed = 2000; // Pause at end
            isDeleting = true;
        }

        // If word is fully deleted
        if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentTitleIndex = (currentTitleIndex + 1) % titles.length;
            typingSpeed = 500; // Pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    return { init };
})();
