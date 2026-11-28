/* ═══════════════════════════════════════════
   NeuralForge — GSAP Animation System
   ═══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ── Mobile Menu ──────────────────────────────
function toggleMenu() {
    const m = document.getElementById('mobileMenu');
    const isOpen = m.classList.contains('open');
    if (!isOpen) {
        m.classList.add('open');
        gsap.fromTo(m.querySelectorAll('a'),
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.35, stagger: 0.07, ease: 'power2.out' }
        );
    } else {
        gsap.to(m.querySelectorAll('a'), {
            x: -20, opacity: 0, duration: 0.2, stagger: 0.04, ease: 'power2.in',
            onComplete: () => m.classList.remove('open')
        });
    }
}

document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    if (menu?.classList.contains('open') && !menu.contains(e.target) && !hamburger?.contains(e.target)) {
        gsap.to(menu.querySelectorAll('a'), {
            x: -20, opacity: 0, duration: 0.2, stagger: 0.04, ease: 'power2.in',
            onComplete: () => menu.classList.remove('open')
        });
    }
});

// ── Cursor Glow Effect ────────────────────────
const cursor = document.createElement('div');
cursor.className = 'cursor-glow';
document.body.appendChild(cursor);

document.addEventListener('mousemove', e => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power2.out' });
});

document.querySelectorAll('a, button, .featured-card, .proj-card, .category-card').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2.5, opacity: 0.6, duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 }));
});

// ── Flash Messages ────────────────────────────
document.querySelectorAll('.flash').forEach((f, i) => {
    gsap.fromTo(f,
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, delay: i * 0.1, ease: 'back.out(1.7)' }
    );
    setTimeout(() => {
        gsap.to(f, { x: 80, opacity: 0, duration: 0.4, ease: 'power2.in', onComplete: () => f.remove() });
    }, 4000);
    f.querySelector('button')?.addEventListener('click', () => {
        gsap.to(f, { x: 80, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => f.remove() });
    });
});

// ── Navbar Entrance ───────────────────────────
gsap.fromTo('.navbar',
    { y: -80, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
);

ScrollTrigger.create({
    start: 'top -60',
    onEnter: () => gsap.to('.navbar', { paddingTop: '0.6rem', paddingBottom: '0.6rem', duration: 0.3 }),
    onLeaveBack: () => gsap.to('.navbar', { paddingTop: '1rem', paddingBottom: '1rem', duration: 0.3 }),
});

// ── Hero Section ──────────────────────────────
if (document.querySelector('.hero-tag')) {
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl
        .fromTo('.hero-tag',
            { y: 20, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
        )
        .fromTo('.hero-title',
            { y: 60, opacity: 0, skewY: 2 },
            { y: 0, opacity: 1, skewY: 0, duration: 0.9, ease: 'power4.out' },
            '-=0.3'
        )
        .fromTo('.hero-sub',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
            '-=0.5'
        )
        .fromTo('.hero-actions .btn-primary, .hero-actions .btn-ghost',
            { y: 20, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(1.7)' },
            '-=0.4'
        )
        .fromTo('.stat',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
            '-=0.3'
        )
        .fromTo('.stat-divider',
            { scaleY: 0, opacity: 0 },
            { scaleY: 1, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
            '<'
        );
}

// Page header for non-hero pages
if (document.querySelector('.page-header')) {
    gsap.fromTo('.page-header .section-tag',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.4 }
    );
    gsap.fromTo('.page-header .page-title',
        { y: 50, opacity: 0, skewY: 1.5 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.8, ease: 'power4.out', delay: 0.55 }
    );
    gsap.fromTo('.page-header .page-sub, .page-header .back-link',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.7 }
    );
}

// ── Section Headers (ScrollTrigger) ──────────
gsap.utils.toArray('.section-header').forEach(header => {
    const tag = header.querySelector('.section-tag');
    const title = header.querySelector('.section-title');
    const seeAll = header.querySelector('.see-all');
    const tl = gsap.timeline({
        scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' }
    });
    if (tag) tl.fromTo(tag, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
    if (title) tl.fromTo(title, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
    if (seeAll) tl.fromTo(seeAll, { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.4');
});

// ── Category Cards ────────────────────────────
gsap.utils.toArray('.category-card').forEach((card, i) => {
    gsap.set(card, { opacity: 0, y: 40, scale: 0.92 });
    ScrollTrigger.create({
        trigger: card,
        start: 'top 90%',
        onEnter: () => gsap.to(card, { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: (i % 4) * 0.08, ease: 'back.out(1.4)' })
    });
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        gsap.to(card, { x: relX * 6, y: relY * 6, rotateX: -relY * 4, rotateY: relX * 4, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
});

// ── Featured Cards ────────────────────────────
gsap.utils.toArray('.featured-card').forEach((card, i) => {
    gsap.set(card, { opacity: 0, y: 60, rotateX: 8 });
    ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        onEnter: () => gsap.to(card, { opacity: 1, y: 0, rotateX: 0, duration: 0.85, delay: i * 0.15, ease: 'power4.out' })
    });
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        gsap.to(card, {
            rotateX: -relY * 6, rotateY: relX * 6, scale: 1.02,
            boxShadow: relX * -10 + 'px ' + relY * -10 + 'px 40px rgba(0,212,170,0.12)',
            duration: 0.3, ease: 'power2.out'
        });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, boxShadow: 'none', duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
});

// ── Project Cards (Grid) ──────────────────────
gsap.utils.toArray('.proj-card').forEach((card, i) => {
    gsap.set(card, { opacity: 0, y: 50, scale: 0.94 });
    ScrollTrigger.create({
        trigger: card,
        start: 'top 90%',
        onEnter: () => gsap.to(card, { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: (i % 3) * 0.1, ease: 'power3.out' })
    });
    card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration: 0.3, ease: 'power2.out' }));
    card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.4, ease: 'elastic.out(1, 0.6)' }));
});

// ── Project Rows ──────────────────────────────
gsap.utils.toArray('.project-row').forEach((row, i) => {
    gsap.set(row, { opacity: 0, x: -30 });
    ScrollTrigger.create({
        trigger: row,
        start: 'top 92%',
        onEnter: () => gsap.to(row, { opacity: 1, x: 0, duration: 0.5, delay: i * 0.06, ease: 'power3.out' })
    });
    row.addEventListener('mouseenter', () => {
        gsap.to(row.querySelector('.row-arrow'), { x: 6, color: '#00d4aa', duration: 0.2 });
        gsap.to(row, { paddingLeft: '2rem', duration: 0.2, ease: 'power2.out' });
    });
    row.addEventListener('mouseleave', () => {
        gsap.to(row.querySelector('.row-arrow'), { x: 0, color: '#64748b', duration: 0.2 });
        gsap.to(row, { paddingLeft: '1.5rem', duration: 0.3, ease: 'power2.out' });
    });
});

// ── About Cards ───────────────────────────────
gsap.utils.toArray('.about-card').forEach((card, i) => {
    gsap.set(card, { opacity: 0, y: 50, rotateZ: i % 2 === 0 ? -1.5 : 1.5 });
    ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        onEnter: () => gsap.to(card, { opacity: 1, y: 0, rotateZ: 0, duration: 0.8, delay: i * 0.1, ease: 'back.out(1.4)' })
    });
});

// ── Stack Items ───────────────────────────────
gsap.utils.toArray('.stack-item').forEach((item, i) => {
    gsap.set(item, { opacity: 0, x: 40 });
    ScrollTrigger.create({
        trigger: item,
        start: 'top 90%',
        onEnter: () => gsap.to(item, { opacity: 1, x: 0, duration: 0.6, delay: i * 0.1, ease: 'power3.out' })
    });
});

// ── Detail Hero ───────────────────────────────
if (document.querySelector('.detail-hero')) {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo('.back-link', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' })
      .fromTo('.detail-meta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.1')
      .fromTo('.detail-title', { y: 50, opacity: 0, skewY: 1 }, { y: 0, opacity: 1, skewY: 0, duration: 0.8, ease: 'power4.out' }, '-=0.3')
      .fromTo('.detail-desc', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.detail-actions > *', { y: 20, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' }, '-=0.3');
}

// ── Detail Blocks ─────────────────────────────
gsap.utils.toArray('.detail-block').forEach((block, i) => {
    gsap.set(block, { opacity: 0, y: 40 });
    ScrollTrigger.create({
        trigger: block,
        start: 'top 85%',
        onEnter: () => gsap.to(block, { opacity: 1, y: 0, duration: 0.7, delay: i * 0.12, ease: 'power3.out' })
    });
});

// ── Sidebar ───────────────────────────────────
if (document.querySelector('.sidebar-block')) {
    gsap.fromTo('.sidebar-block, .danger-zone',
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out', delay: 0.7 }
    );
}

// ── Tech Tags ─────────────────────────────────
gsap.utils.toArray('.tech-tag, .tech-pill').forEach((pill, i) => {
    gsap.set(pill, { opacity: 0, scale: 0.8 });
    ScrollTrigger.create({
        trigger: pill,
        start: 'top 95%',
        onEnter: () => gsap.to(pill, { opacity: 1, scale: 1, duration: 0.4, delay: i * 0.04, ease: 'back.out(1.5)' })
    });
});

// ── Accuracy Counter ──────────────────────────
const accBig = document.querySelector('.acc-big');
if (accBig) {
    const target = parseFloat(accBig.textContent) || 0;
    gsap.fromTo('.acc-circle',
        { scale: 0, opacity: 0, rotation: -90 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 0.9 }
    );
    gsap.to({ val: 0 }, {
        val: target, duration: 1.8, ease: 'power2.out', delay: 1.1,
        onUpdate: function () {
            accBig.textContent = Math.round(this.targets()[0].val) + '%';
        }
    });
}

// ── Form Animations ───────────────────────────
if (document.querySelector('.project-form')) {
    gsap.fromTo('.form-container', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.5 });
    gsap.fromTo('.form-group', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out', delay: 0.65 });
    gsap.fromTo('.form-actions', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)', delay: 0.9 });
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('focus', () => gsap.to(input, { scale: 1.01, duration: 0.2, ease: 'power2.out' }));
        input.addEventListener('blur', () => gsap.to(input, { scale: 1, duration: 0.2, ease: 'power2.out' }));
    });
}

// ── Filter Buttons ────────────────────────────
gsap.utils.toArray('.filter-btn').forEach((btn, i) => {
    gsap.fromTo(btn,
        { opacity: 0, y: -15, scale: 0.85 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, delay: 0.4 + i * 0.06, ease: 'back.out(1.7)' }
    );
    btn.addEventListener('mouseenter', () => gsap.to(btn, { y: -3, duration: 0.2, ease: 'power2.out' }));
    btn.addEventListener('mouseleave', () => gsap.to(btn, { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.5)' }));
});

// ── Info Rows ─────────────────────────────────
gsap.utils.toArray('.info-row').forEach((row, i) => {
    gsap.fromTo(row,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5, delay: 0.8 + i * 0.1, ease: 'power2.out' }
    );
});

// ── Floating Orbs ─────────────────────────────
const heroEl = document.querySelector('.hero');
if (heroEl) {
    heroEl.style.position = 'relative';
    ['#00d4aa', '#0ea5e9', '#a78bfa'].forEach((color, i) => {
        const orb = document.createElement('div');
        orb.style.cssText = 'position:absolute;border-radius:50%;pointer-events:none;z-index:0;width:' + (300 + i * 100) + 'px;height:' + (300 + i * 100) + 'px;background:radial-gradient(circle,' + color + '18 0%,transparent 70%);top:' + (-50 + i * 30) + '%;left:' + (20 + i * 30) + '%;filter:blur(60px);';
        heroEl.appendChild(orb);
        gsap.to(orb, {
            x: (i % 2 === 0 ? 1 : -1) * (30 + i * 15),
            y: (i % 2 === 0 ? -1 : 1) * (20 + i * 10),
            duration: 4 + i * 1.5, repeat: -1, yoyo: true,
            ease: 'sine.inOut', delay: i * 0.8
        });
    });
}

// ── Scroll Progress Bar ───────────────────────
const progressBar = document.createElement('div');
progressBar.style.cssText = 'position:fixed;top:0;left:0;height:2px;z-index:9999;background:linear-gradient(90deg,#00d4aa,#0ea5e9);width:0%;transform-origin:left;';
document.body.appendChild(progressBar);
ScrollTrigger.create({
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: self => gsap.set(progressBar, { width: self.progress * 100 + '%' })
});

// ── Parallax Grid ─────────────────────────────
gsap.to('.grid-bg', {
    backgroundPositionY: '60px',
    ease: 'none',
    scrollTrigger: { start: 'top top', end: 'bottom bottom', scrub: 1 }
});

// ── Footer Reveal ─────────────────────────────
gsap.fromTo('.footer-brand, .footer-links',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer', start: 'top 90%' } }
);

// ── Cursor CSS ────────────────────────────────
const cursorStyle = document.createElement('style');
cursorStyle.textContent = '.cursor-glow{position:fixed;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle,rgba(0,212,170,0.5) 0%,transparent 70%);pointer-events:none;z-index:9998;transform:translate(-50%,-50%);mix-blend-mode:screen;}@media(hover:none){.cursor-glow{display:none;}}';
document.head.appendChild(cursorStyle);
