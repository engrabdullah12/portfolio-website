/* =========================================================
   Muhammad Abdullah | AI Automation Engineer
   Machine Template - JavaScript Interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ── Mobile navigation toggle ──
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
        // Close menu on nav link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    // ── FAQ accordion — right-arrow chevron (exact Machine behavior) ──
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item   = btn.parentElement;
            const isOpen = item.classList.contains('open');
            // Close all
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            // Toggle clicked
            if (!isOpen) item.classList.add('open');
        });
    });

    // ── Scroll reveal (IntersectionObserver) ──
    const revealEls = document.querySelectorAll(
        '.benefit-card, .process-card, .work-card, .testimonial-card, .hero-card, .service-sticky-inner, .contact-item, .faq-list, .footer-cta-card'
    );
    revealEls.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => observer.observe(el));

    // ── Navbar active section highlight ──
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
    const scrollSpy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navAnchors.forEach(a => a.style.color = '');
                const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (active) active.style.color = '#00ffff';
            }
        });
    }, { threshold: 0.4 });
    sections.forEach(s => scrollSpy.observe(s));

    // ── Contact form handler ──
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form && status) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            status.textContent = 'Sending...';
            setTimeout(() => {
                status.textContent = '✓ Message sent! I\'ll get back to you within 24 hours.';
                form.reset();
            }, 1200);
        });
    }
});
