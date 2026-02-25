/* ============================================================
   GAMER THEME — MAIN JAVASCRIPT
   ============================================================ */

// ======================== PARTICLE CANVAS ========================
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.r = Math.random() * 1.5 + 0.5;
            this.a = Math.random() * 0.5 + 0.1;
            this.color = Math.random() < 0.6 ? '#00f5ff' : (Math.random() < 0.5 ? '#bf00ff' : '#39ff14');
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.a;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.save();
                    ctx.globalAlpha = (1 - dist / 100) * 0.12;
                    ctx.strokeStyle = '#00f5ff';
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        requestAnimationFrame(loop);
    }
    loop();
})();


// ======================== NAVBAR ========================
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.g-nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (toggle) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
        });
    }

    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('[id]');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.g-nav-link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: 0.3, rootMargin: `-${70}px 0px 0px 0px` });

    sections.forEach(s => navObserver.observe(s));
})();


// ======================== SCROLL ANIMATIONS ========================
(function initScrollAnimations() {
    const items = document.querySelectorAll('.animate-on-scroll');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 80);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    items.forEach(el => obs.observe(el));
})();


// ======================== SKILL BAR ANIMATION ========================
(function initSkillBars() {
    const bars = document.querySelectorAll('.si-bar-fill');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const w = bar.getAttribute('data-w');
                setTimeout(() => { bar.style.width = w + '%'; }, 200);
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    bars.forEach(b => obs.observe(b));
})();


// ======================== TYPED TEXT ========================
(function initTyping() {
    const el = document.getElementById('typed-text');
    if (!el) return;

    const strings = [
        'Backend Engineer',
        'AI/ML Developer',
        'System Architect',
        'Open Source Contributor',
        'Lifelong Learner'
    ];

    let si = 0, ci = 0, deleting = false;

    function type() {
        const current = strings[si];
        if (!deleting) {
            el.textContent = current.slice(0, ci + 1);
            ci++;
            if (ci === current.length) {
                deleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            el.textContent = current.slice(0, ci - 1);
            ci--;
            if (ci === 0) {
                deleting = false;
                si = (si + 1) % strings.length;
            }
        }
        setTimeout(type, deleting ? 60 : 90);
    }
    type();
})();


// ======================== HUD ELEMENTS ========================
(function initHUD() {
    // Fake ping
    const pingEl = document.getElementById('ping-val');
    if (pingEl) {
        setInterval(() => {
            const ping = Math.floor(Math.random() * 20 + 5);
            pingEl.textContent = ping + ' ms';
        }, 2000);
    }

    // Fake FPS counter
    const fpsEl = document.getElementById('fps-val');
    if (fpsEl) {
        let lastTime = performance.now();
        let frames = 0;
        function countFPS() {
            frames++;
            const now = performance.now();
            if (now - lastTime >= 1000) {
                fpsEl.textContent = frames;
                frames = 0;
                lastTime = now;
            }
            requestAnimationFrame(countFPS);
        }
        requestAnimationFrame(countFPS);
    }
})();


// ======================== BACK TO TOP ========================
(function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) btn.classList.add('show');
        else btn.classList.remove('show');
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


// ======================== KONAMI CODE EASTER EGG ========================
(function initKonami() {
    const code = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let pos = 0;
    document.addEventListener('keydown', (e) => {
        if (e.keyCode === code[pos]) {
            pos++;
            if (pos === code.length) {
                pos = 0;
                showEasterEgg();
            }
        } else {
            pos = 0;
        }
    });

    function showEasterEgg() {
        const div = document.createElement('div');
        div.style.cssText = `
            position: fixed; inset: 0; z-index: 99999;
            background: rgba(0,0,0,0.92);
            display: flex; flex-direction: column;
            align-items: center; justify-content: center;
            color: #00f5ff; font-family: 'Orbitron', monospace;
            text-align: center; cursor: pointer;
        `;
        div.innerHTML = `
            <div style="font-size:4rem;margin-bottom:20px;filter:drop-shadow(0 0 20px #00f5ff)">🎮</div>
            <div style="font-size:1.5rem;font-weight:900;letter-spacing:4px;margin-bottom:12px;text-shadow:0 0 20px #00f5ff">KONAMI CODE UNLOCKED!</div>
            <div style="font-size:0.8rem;color:#39ff14;letter-spacing:2px">+9999 XP BONUS ACTIVATED</div>
            <div style="margin-top:30px;font-size:0.6rem;color:#4a5568;letter-spacing:2px">CLICK ANYWHERE TO CLOSE</div>
        `;
        div.addEventListener('click', () => div.remove());
        document.body.appendChild(div);
    }
})();
