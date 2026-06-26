/* ============================================
   AUTOVERSE — INTERACTIVE JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- HEADER SCROLL EFFECT ----------
    const header = document.getElementById('header');

    const onScroll = () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back-to-top button
        const btt = document.getElementById('back-to-top');
        if (btt) {
            if (window.scrollY > 600) {
                btt.classList.add('visible');
            } else {
                btt.classList.remove('visible');
            }
        }

        // Active nav link based on scroll position
        updateActiveNav();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial check

    // ---------- MOBILE MENU ----------
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            nav.classList.toggle('open');
            document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu when clicking a nav link
        nav.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                nav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ---------- ACTIVE NAV ON SCROLL ----------
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav__link');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // ---------- ANIMATED STAT COUNTERS ----------
    const statNumbers = document.querySelectorAll('.hero__stat-number');
    let statsAnimated = false;

    function animateCounters() {
        if (statsAnimated) return;
        statsAnimated = true;

        statNumbers.forEach(el => {
            const target = parseFloat(el.getAttribute('data-count'));
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const startTime = performance.now();

            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = eased * target;

                if (isDecimal) {
                    el.textContent = value.toFixed(1);
                } else {
                    el.textContent = Math.floor(value).toLocaleString();
                }

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
                }
            }

            requestAnimationFrame(tick);
        });
    }

    // Run counter animation once visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) heroObserver.observe(heroStats);

    // ---------- SCROLL REVEAL ----------
    const revealElements = document.querySelectorAll(
        '.model-card, .feature-card, .gallery__item, .testimonial-card, .cta-box, .section-header'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                // Stagger sibling reveals
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- FORM HANDLING ----------
    const form = document.getElementById('cta-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.innerHTML;

            // Show success state
            submitBtn.innerHTML = '✓ Inquiry Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #3ecf8e, #2ba370)';
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.pointerEvents = '';
                form.reset();
            }, 3000);
        });
    }

    // ---------- HERO IMAGE SLIDESHOW LOOP ----------
    const slides = document.querySelectorAll('.hero__slide');
    let currentSlide = 0;

    if (slides.length > 1) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 4000); // Change image every 4 seconds
    }

    // ---------- GALLERY IMAGE LIGHTBOX EFFECT (simple) ----------
    const galleryItems = document.querySelectorAll('.gallery__item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;

            // Create a fullscreen overlay
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed; inset: 0; z-index: 9999;
                background: rgba(10,10,15,0.95);
                display: flex; align-items: center; justify-content: center;
                cursor: zoom-out;
                animation: fadeIn 0.3s ease;
            `;

            const clone = img.cloneNode();
            clone.style.cssText = `
                max-width: 90vw; max-height: 90vh;
                object-fit: contain; border-radius: 12px;
                box-shadow: 0 20px 80px rgba(0,0,0,0.6);
                animation: scaleIn 0.3s cubic-bezier(0.22,1,0.36,1);
            `;

            overlay.appendChild(clone);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';

            overlay.addEventListener('click', () => {
                overlay.style.animation = 'fadeOut 0.2s ease forwards';
                setTimeout(() => {
                    overlay.remove();
                    document.body.style.overflow = '';
                }, 200);
            });
        });
    });

    // Add lightbox keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
        @keyframes scaleIn { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    `;
    document.head.appendChild(style);

    // ---------- TILT EFFECT ON MODEL CARDS ----------
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

});
