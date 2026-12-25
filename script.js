/* ============================================================
   ANEELA KHANUM — PORTFOLIO SCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ============================================================
       1. TYPING ANIMATION (Hero Title)
       ============================================================ */
    const typingElement = document.querySelector('.typing-text');

    if (typingElement) {
        const phrases = [
            'BS Computer Science Graduate',
            'Junior Web Developer',
            'Frontend Developer',
            'Full stack Developer',
            'Python Enthusiast',
            'Problem Solver'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 80;

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 40;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 80;
            }

            // Finished typing full phrase
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 1500; // pause before deleting
            }
            // Finished deleting phrase
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 400; // pause before typing next
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Start typing after a short delay
        setTimeout(typeEffect, 800);
    }


    /* ============================================================
       2. ACTIVE NAV LINK ON SCROLL
       ============================================================ */
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id], header[id]');

    function highlightNav() {
        const scrollY = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // run on load


    /* ============================================================
       3. SMOOTH SCROLL FOR NAV LINKS
       ============================================================ */
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    const offset = 80; // navbar height
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            }
        });
    });


    /* ============================================================
       4. SCROLL REVEAL ANIMATIONS
       ============================================================ */
    const revealElements = document.querySelectorAll(
        '.section-header, .about-grid, .edu-card, .timeline-item, ' +
        '.featured-project, .project-card, .skill-card, .cert-card, ' +
        '.contact-card, .highlight-card, .stats-strip'
    );

    // Add base reveal class
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ============================================================
       5. STATS COUNTER ANIMATION
       ============================================================ */
    const statsStrip = document.querySelector('.stats-strip');
    const statNumbers = document.querySelectorAll('.stat h3');

    if (statsStrip && statNumbers.length) {
        let counterStarted = false;

        function animateCounters() {
            statNumbers.forEach(stat => {
                const text = stat.textContent.trim();
                const target = parseInt(text, 10);
                const suffix = text.replace(/[0-9]/g, '');

                if (isNaN(target)) return;

                let current = 0;
                const duration = 1500;
                const stepTime = Math.max(Math.floor(duration / target), 20);

                const timer = setInterval(() => {
                    current++;
                    stat.textContent = current + suffix;
                    if (current >= target) {
                        clearInterval(timer);
                        stat.textContent = target + suffix;
                    }
                }, stepTime);
            });
        }

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterStarted) {
                    counterStarted = true;
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        statsObserver.observe(statsStrip);
    }


    /* ============================================================
       6. CERTIFICATE IMAGE ERROR HANDLING
       ============================================================ */
    const certImages = document.querySelectorAll('.cert-image-wrap img');

    certImages.forEach(img => {
        img.addEventListener('error', () => {
            // Prevent infinite error loop
            img.onerror = null;

            // Replace with a styled placeholder
            const placeholder = document.createElement('div');
            placeholder.className = 'cert-placeholder';
            placeholder.innerHTML = `
                <span style="font-size: 40px; display: block; margin-bottom: 10px;">📜</span>
                <p style="color: #aaaabd; font-size: 14px;">Certificate image not available</p>
            `;
            placeholder.style.cssText = `
                width: 100%;
                padding: 40px 20px;
                border-radius: 10px;
                border: 1px dashed #292941;
                background: rgba(139, 92, 246, 0.05);
                text-align: center;
            `;

            img.parentNode.replaceChild(placeholder, img);
        });
    });


    /* ============================================================
       7. CLOSE OTHER CERTIFICATES WHEN ONE OPENS (optional UX)
       ============================================================ */
    const certCards = document.querySelectorAll('.cert-card');

    certCards.forEach(card => {
        card.addEventListener('toggle', () => {
            if (card.open) {
                certCards.forEach(other => {
                    if (other !== card && other.open) {
                        other.open = false;
                    }
                });
            }
        });
    });


    /* ============================================================
       8. NAVBAR SHADOW ON SCROLL
       ============================================================ */
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

});