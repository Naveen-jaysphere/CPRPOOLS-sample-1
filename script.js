function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const body = document.body;
    
    if (mobileToggle) {
        // Use a flag to prevent double-triggering on devices that fire both touch and click
        let lastTrigger = 0;

        const toggleMenu = (e) => {
            const now = Date.now();
            if (now - lastTrigger < 500) return; // Prevent double taps
            lastTrigger = now;

            if (e) {
                if (e.cancelable) e.preventDefault();
                e.stopPropagation();
            }
            
            body.classList.toggle('nav-active');
            
            // Prevent body scroll when menu is open
            if (body.classList.contains('nav-active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        };

        // Clear any previous listeners by cloning if necessary, but here we just add them
        mobileToggle.addEventListener('click', toggleMenu, { passive: false });
        mobileToggle.addEventListener('touchstart', toggleMenu, { passive: false });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // Smooth Scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                body.classList.remove('nav-active');
                body.style.overflow = '';
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Global observer for animations
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .trust-item, .section-header').forEach(el => {
        observer.observe(el);
    });
});
