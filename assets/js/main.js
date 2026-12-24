/* ============================================================
   darian@security — Shared JavaScript
   ============================================================ */

// Mobile menu toggle
function toggleMobileMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// Scroll-triggered animations
const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// Staggered card animations
function staggerCards(selector) {
    document.querySelectorAll(selector).forEach((el, i) => {
        el.style.animationDelay = `${i * 0.1}s`;
    });
}
staggerCards('.card');
staggerCards('.skill-category');
staggerCards('.blog-card');
staggerCards('.contact-item');

// Highlight current page in nav
(function highlightNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        // Match exact page or index
        if (
            (href === 'index.html' && (path.endsWith('/') || path.endsWith('index.html'))) ||
            (href !== 'index.html' && path.endsWith(href))
        ) {
            link.classList.add('active');
        }
    });
})();

// Random terminal glitch effect
setInterval(() => {
    document.querySelectorAll('.command, .terminal-bright').forEach(el => {
        if (Math.random() < 0.01) {
            el.style.textShadow = '2px 0 #ff00ff, -2px 0 #00ffff';
            setTimeout(() => { el.style.textShadow = 'none'; }, 100);
        }
    });
}, 5000);

// Cursor spotlight on cards
document.addEventListener('pointermove', e => {
    const card = e.target.closest('.card, .blog-card, .skill-category, .contact-item');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

// tmux-style status bar on every page
(function statusBar() {
    const root = document.querySelector('.logo').getAttribute('href').replace('index.html', '');
    const path = window.location.pathname;
    const current = path.includes('/blog') ? 'd.log' : path.endsWith('about.html') ? 'about'
        : (path.endsWith('/') || path.endsWith('index.html')) ? 'home' : '';
    const bar = document.createElement('nav');
    bar.className = 'tmux';
    bar.setAttribute('aria-label', 'Status bar');
    const windows = [['home', 'index.html'], ['about', 'about.html'], ['d.log', 'blog.html']]
        .map(([name, file], i) => `<a href="${root}${file}"${name === current ? ' class="current"' : ''}>${i}:${name}${name === current ? '*' : ''}</a>`);
    bar.innerHTML = `<span class="tmux-session">[darian]</span>${windows.join('')}<span class="tmux-clock"></span>`;
    document.body.append(bar);
    const clock = bar.querySelector('.tmux-clock');
    const tick = () => { clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }); };
    tick();
    setInterval(tick, 1000);
})();
