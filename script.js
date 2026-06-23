/* ==========================================================================
   Muhammad Abdullah Portfolio - Custom JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Dynamic Typing Effect (Hero Section)
    // ---------------------------------------------------------
    const typingTextElement = document.getElementById('typing-text');
    const words = [
        "AI Automation Engineer",
        "Python Developer",
        "Voice AI Agent Architect",
        "n8n Workflow Expert",
        "Conversational AI Specialist"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting
        } else {
            // Add character
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Regular typing speed
        }

        // State control
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at completion
            typingSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingTextElement) {
        typeEffect();
    }

    // ---------------------------------------------------------
    // 2. Navbar Scrolling Behavior (Shrink / Shadow)
    // ---------------------------------------------------------
    const navbar = document.querySelector('.navbar');
    
    function handleScrollNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScrollNavbar);
    handleScrollNavbar(); // Initial run in case of reload

    // ---------------------------------------------------------
    // 3. Mobile Navigation Menu Toggle
    // ---------------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            
            // Toggle hamburger icon animation
            const bars = mobileToggle.querySelectorAll('.bar');
            if (mobileToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('open');
                
                const bars = mobileToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // ---------------------------------------------------------
    // 4. Scroll Active Link Highlight (Intersection Observer)
    // ---------------------------------------------------------
    const sections = document.querySelectorAll('section');
    const navMenuLinks = document.querySelectorAll('.nav-menu .nav-link:not(.btn-nav)');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Highlight when 30% of the section is visible
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navMenuLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ---------------------------------------------------------
    // 5. Scroll Entrance Animations (Reveal Effect)
    // ---------------------------------------------------------
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before entering
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appeared');
                observer.unobserve(entry.target); // Stop tracking once animated
            }
        });
    }, revealObserverOptions);

    animateElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ---------------------------------------------------------
    // 6. Interactive Projects Category Filter
    // ---------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active status on buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Card transitions
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    // Small delay to trigger entry transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    // Delay adding hidden display so fade transition completes
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });

    // ---------------------------------------------------------
    // 7. Back-to-Top Navigation Button
    // ---------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ---------------------------------------------------------
    // 8. Contact Form Validator & Submission Feedback
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const formAction = contactForm.getAttribute('action');
            
            // Check if user is using default placeholder
            if (formAction.includes('placeholder_id')) {
                e.preventDefault(); // Stop actual post
                
                // Show a modern custom success animation feedback
                formStatus.textContent = "Processing details...";
                formStatus.className = "form-status success";
                
                setTimeout(() => {
                    formStatus.innerHTML = `<strong>Success!</strong> Thank you, ${document.getElementById('formName').value}. Your message has been routed successfully.<br><span style="font-size: 0.8rem; opacity: 0.8;">Note: Update the form action ID in <code>index.html</code> to link to your real Formspree endpoint.</span>`;
                    contactForm.reset();
                }, 1000);
            } else {
                // Let the form submit normally if endpoint is changed
                formStatus.textContent = "Sending your message...";
                formStatus.className = "form-status";
            }
        });
    }
});
