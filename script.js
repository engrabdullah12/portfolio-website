/* ==========================================================================
   Muhammad Abdullah Portfolio - Machine Framer Template Custom JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Mobile Navigation Toggle
    // ---------------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
        });

        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('open');
            });
        });
    }

    // ---------------------------------------------------------
    // 2. FAQ Accordion Expand/Collapse
    // ---------------------------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isOpen = faqItem.classList.contains('active');

            // Close all active items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle clicked item if it wasn't open
            if (!isOpen) {
                faqItem.classList.add('active');
            }
        });
    });

    // ---------------------------------------------------------
    // 3. Scroll Entrance Reveal Observer
    // ---------------------------------------------------------
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appeared');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    animateElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ---------------------------------------------------------
    // 4. Back to Top Floating Button
    // ---------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTopBtn');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ---------------------------------------------------------
    // 5. Contact / Booking Form Interceptor
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            const formAction = contactForm.getAttribute('action');
            
            // Handle placeholder demo state gracefully
            if (formAction.includes('placeholder_id')) {
                e.preventDefault();
                
                formStatus.textContent = "Processing inquiry...";
                formStatus.className = "form-status success";
                
                setTimeout(() => {
                    const userName = document.getElementById('formName').value || 'there';
                    formStatus.innerHTML = `<strong>Inquiry Received!</strong> Thank you, ${userName}. Your project details have been routed successfully.<br><span style="font-size:0.75rem;opacity:0.8;">Note: Update the form action URL in index.html to link your Formspree ID.</span>`;
                    contactForm.reset();
                }, 1000);
            }
        });
    }
});
