// Home page: rotating role, mini shell
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Short startup log, once per browser session; any key or click skips it
(function boot() {
    let seen = false;
    try { seen = sessionStorage.getItem('booted'); sessionStorage.setItem('booted', '1'); } catch (e) {}
    if (still || seen || window.location.hash) return;
    const screen = document.createElement('div');
    screen.className = 'boot';
    screen.setAttribute('aria-hidden', 'true');
    document.body.append(screen);
    const lines = ['darian@garcia boot', 'Mounting /portfolio', 'Loading AI models', 'Verifying Okta session',
        'Applying compliance guardrails', 'Starting d.log', 'Launching terminal'];
    let i = 0, timer;
    const finish = () => {
        clearTimeout(timer);
        screen.classList.add('done');
        removeEventListener('keydown', finish);
        setTimeout(() => screen.remove(), 400);
    };
    (function next() {
        if (i === lines.length) { timer = setTimeout(finish, 300); return; }
        screen.insertAdjacentHTML('beforeend', `<div><b>[  OK  ]</b> ${lines[i++]}</div>`);
        timer = setTimeout(next, 180);
    })();
    screen.insertAdjacentHTML('afterbegin', '<div>press any key or click to skip</div>');
    screen.addEventListener('click', finish);
    addEventListener('keydown', finish);
})();

(function rotateRole() {
    const el = document.getElementById('role');
    if (still) return;
    const roles = ['IT Systems Engineer', 'AI & Security', 'Automation', 'Endpoint Management'];
    let r = 0, n = 0, step = 1;
    (function tick() {
        n += step;
        el.textContent = roles[r].slice(0, n);
        let wait = step > 0 ? 70 : 35;
        if (n === roles[r].length) { step = -1; wait = 1800; }
        else if (n === 0) { step = 1; r = (r + 1) % roles.length; wait = 300; }
        setTimeout(tick, wait);
    })();
})();

(function shell() {
    const form = document.getElementById('shell-form');
    const input = document.getElementById('shell-input');
    const log = document.getElementById('shell-log');
    const link = (href, text) => `<a href="${href}">${text}</a>`;
    // Post list comes from blog.html, so newly published posts show up on their own
    let posts = {};
    const loaded = fetch('blog.html').then(r => r.text()).then(html => {
        new DOMParser().parseFromString(html, 'text/html').querySelectorAll('.blog-card h3 a').forEach(a => {
            const href = a.getAttribute('href');
            posts[href.split('/').pop().replace('.html', '')] = href;
        });
    }).catch(() => {});
    const commands = {
        help: () => 'commands: ai, whoami, neofetch, skills, ls, cat <post>, blog, about, contact, clear\nTab completes, up/down recalls',
        ai: () => 'AI work: implementation, compliance, regulation, configuration, deployment',
        cat: arg => {
            const slug = (arg || '').replace(/\.md$/, '');
            if (!slug) return 'usage: cat <post>\n' + Object.keys(posts).join('\n');
            if (!Object.hasOwn(posts, slug)) return 'cat: no such post (try ls)';
            window.location.href = posts[slug];
            return 'opening...';
        },
        neofetch: () => [
            'darian@garcia', '-------------',
            'Role:     IT Systems Engineer',
            'Focus:    AI and security; automation, endpoints',
            'Uptime:   8+ years in IT',
            'Location: New Mexico (Remote)',
            'Tools:    Jamf Pro, Intune, Okta, Terraform',
            'Shell:    bash, python',
            'Certs:    Security+, Jamf 300',
            'Theme:    Tokyo Night',
        ].join('\n'),
        whoami: () => 'Darian Garcia, IT Systems Engineer focused on AI and security.',
        skills: () => 'AI implementation, AI compliance, Jamf Pro, Intune, Okta, Terraform, Python, Bash, NIST 800-53, DISA STIG',
        blog: () => link('blog.html', 'open D.Log'),
        about: () => link('about.html', 'open About'),
        contact: () => link('mailto:hello@dariangarcia.com', 'hello@dariangarcia.com'),
        ls: () => ['about', 'blog', 'contact', ...Object.keys(posts).map(p => p + '.md')].join('  '),
        sudo: () => 'Nice try. This incident will be reported.',
    };
    const history = [];
    let at = 0;
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const raw = input.value.trim();
        input.value = '';
        if (!raw) return;
        history.push(raw);
        at = history.length;
        const [word, arg] = raw.split(/\s+/);
        const name = word.toLowerCase();
        if (name === 'clear') { log.textContent = ''; return; }
        await loaded;
        const echo = document.createElement('div');
        echo.textContent = '$ ' + raw;
        const out = document.createElement('div');
        if (Object.hasOwn(commands, name)) out.innerHTML = commands[name](arg);
        else out.textContent = `command not found: ${name} (try help)`;
        log.append(echo, out);
        log.scrollTop = log.scrollHeight;
    });
    input.addEventListener('keydown', e => {
        // Tab only takes over when there is something to complete, so keyboard users can still leave
        if (e.key === 'Tab' && !e.shiftKey && input.value) {
            const value = input.value;
            const onPost = value.startsWith('cat ');
            const part = onPost ? value.slice(4) : value;
            const hits = Object.keys(onPost ? posts : commands).filter(k => k.startsWith(part));
            if (!hits.length) return;
            let common = hits[0];
            hits.forEach(h => { while (!h.startsWith(common)) common = common.slice(0, -1); });
            if (common === part && hits.length === 1) return;
            e.preventDefault();
            input.value = (onPost ? 'cat ' : '') + common;
            return;
        }
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        at = Math.max(0, Math.min(history.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
        input.value = history[at] || '';
    });
})();
