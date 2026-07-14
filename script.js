/* ============================================ */
/* SOUTGRAND INT'L HOTEL - VANILLA JAVASCRIPT   */
/* ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // DOM ELEMENT REFERENCES
    // ============================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const loadingScreen = document.getElementById('loading-screen');

    // ============================================
    // LOADING SCREEN
    // ============================================
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 2400);
    });

    // ============================================
    // STICKY NAVBAR & SCROLL EFFECTS
    // ============================================
    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll progress bar
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollY / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';

        // Back to top button
        if (scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link
        updateActiveNavLink();
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    // ============================================
    // HAMBURGER MENU
    // ============================================
    hamburger.addEventListener('click', () => {
        const isActive = hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    mobileOverlay.addEventListener('click', closeMobileMenu);

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });

    // ============================================
    // SMOOTH SCROLLING
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // ACTIVE NAVIGATION LINKS
    // ============================================
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ============================================
    // COUNTER ANIMATION (About Stats)
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => counterObserver.observe(stat));

    function animateCounter(el, target) {
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    // ============================================
    // GALLERY LIGHTBOX
    // ============================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    let currentImageIndex = 0;
    const galleryImages = Array.from(galleryItems).map(item => item.querySelector('img').src);

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(galleryImages[index], index);
        });
    });

    function openLightbox(src, index) {
        lightboxImg.src = src;
        lightboxCounter.textContent = `${index + 1} / ${galleryImages.length}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex];
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex];
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });

    // ============================================
    // TESTIMONIALS SLIDER
    // ============================================
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dots = document.querySelectorAll('.slider-dot');
    const slides = track.querySelectorAll('.testimonial-card');

    let currentSlide = 0;
    let autoSlideInterval;
    const totalSlides = slides.length;

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(index);
            startAutoSlide();
        });
    });

    const sliderContainer = document.getElementById('testimonials-slider');
    sliderContainer.addEventListener('mouseenter', stopAutoSlide);
    sliderContainer.addEventListener('mouseleave', startAutoSlide);

    startAutoSlide();

    // ============================================
    // BOOKING FORM VALIDATION
    // ============================================
    const bookingForm = document.getElementById('booking-form');
    const bookingSuccess = document.getElementById('booking-success');
    const bookingReset = document.getElementById('booking-reset');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateBookingForm()) {
            const submitBtn = document.getElementById('booking-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Processing...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                bookingForm.style.display = 'none';
                bookingSuccess.classList.add('active');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1800);
        }
    });

    bookingReset.addEventListener('click', () => {
        bookingForm.reset();
        bookingForm.style.display = 'block';
        bookingSuccess.classList.remove('active');
        clearFormErrors(bookingForm);
    });

    function validateBookingForm() {
        let isValid = true;

        const name = document.getElementById('booking-name');
        const email = document.getElementById('booking-email');
        const phone = document.getElementById('booking-phone');
        const checkin = document.getElementById('booking-checkin');
        const checkout = document.getElementById('booking-checkout');
        const guests = document.getElementById('booking-guests');
        const room = document.getElementById('booking-room');

        // Name validation
        if (name.value.trim().length < 2) {
            showError('error-name', 'Please enter your full name');
            isValid = false;
        } else {
            clearError('error-name');
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError('error-email', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError('error-email');
        }

        // Phone validation
        const phoneDigits = phone.value.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            showError('error-phone', 'Please enter a valid phone number');
            isValid = false;
        } else {
            clearError('error-phone');
        }

        // Check-in validation
        const today = new Date().toISOString().split('T')[0];
        if (!checkin.value || checkin.value < today) {
            showError('error-checkin', 'Please select a valid check-in date');
            isValid = false;
        } else {
            clearError('error-checkin');
        }

        // Check-out validation
        if (!checkout.value || (checkin.value && checkout.value <= checkin.value)) {
            showError('error-checkout', 'Check-out must be after check-in');
            isValid = false;
        } else {
            clearError('error-checkout');
        }

        // Guests validation
        if (!guests.value) {
            showError('error-guests', 'Please select number of guests');
            isValid = false;
        } else {
            clearError('error-guests');
        }

        // Room validation
        if (!room.value) {
            showError('error-room', 'Please select a room type');
            isValid = false;
        } else {
            clearError('error-room');
        }

        return isValid;
    }

    // Set minimum dates
    const checkinInput = document.getElementById('booking-checkin');
    const checkoutInput = document.getElementById('booking-checkout');
    if (checkinInput) {
        checkinInput.min = new Date().toISOString().split('T')[0];
    }
    if (checkoutInput) {
        checkinInput.addEventListener('change', () => {
            checkoutInput.min = checkinInput.value;
        });
    }

    // ============================================
    // CONTACT FORM VALIDATION
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    const contactReset = document.getElementById('contact-reset');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateContactForm()) {
            const submitBtn = document.getElementById('contact-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.style.display = 'none';
                contactSuccess.classList.add('active');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1800);
        }
    });

    contactReset.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = 'block';
        contactSuccess.classList.remove('active');
        clearFormErrors(contactForm);
    });

    function validateContactForm() {
        let isValid = true;

        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const message = document.getElementById('contact-message');

        if (name.value.trim().length < 2) {
            showError('contact-error-name', 'Please enter your name');
            isValid = false;
        } else {
            clearError('contact-error-name');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError('contact-error-email', 'Please enter a valid email');
            isValid = false;
        } else {
            clearError('contact-error-email');
        }

        if (message.value.trim().length < 10) {
            showError('contact-error-message', 'Message must be at least 10 characters');
            isValid = false;
        } else {
            clearError('contact-error-message');
        }

        return isValid;
    }

    // ============================================
    // FORM HELPER FUNCTIONS
    // ============================================
    function showError(id, message) {
        const errorEl = document.getElementById(id);
        if (errorEl) {
            errorEl.textContent = message;
            const input = errorEl.parentElement.querySelector('input, select, textarea');
            if (input) input.style.borderColor = '#dc2626';
        }
    }

    function clearError(id) {
        const errorEl = document.getElementById(id);
        if (errorEl) {
            errorEl.textContent = '';
            const input = errorEl.parentElement.querySelector('input, select, textarea');
            if (input) input.style.borderColor = '';
        }
    }

    function clearFormErrors(form) {
        form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
        form.querySelectorAll('input, select, textarea').forEach(el => el.style.borderColor = '');
    }

    // Real-time validation
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('input', function() {
            const errorId = this.parentElement.querySelector('.form-error')?.id;
            if (errorId && this.value.trim()) {
                clearError(errorId);
            }
        });
    });

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    document.querySelectorAll('.btn-ripple').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // PARALLAX HERO BACKGROUND
    // ============================================
    const heroBg = document.querySelector('.hero-bg');

    function handleParallax() {
        if (window.innerWidth > 768) {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
            }
        }
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // NEWSLETTER FORM
    // ============================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');
            const originalIcon = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = '#22c55e';
            input.value = '';
            input.placeholder = 'Subscribed!';

            setTimeout(() => {
                btn.innerHTML = originalIcon;
                btn.style.background = '';
                input.placeholder = 'Your email address';
            }, 2500);
        });
    }

    // ============================================
    // LAZY LOADING FALLBACK
    // ============================================
    if (!('loading' in HTMLImageElement.prototype)) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.removeAttribute('loading');
                    imageObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // CONSOLE WELCOME
    // ============================================
    console.log('%c🏨 SOUTGRAND INTL HOTEL', 'font-size: 22px; font-weight: bold; color: #0E4A7B;');
    console.log('%cLuxury Beyond Expectations', 'font-size: 14px; color: #D4AF37;');
    console.log('%cLagos, Nigeria', 'font-size: 12px; color: #6B7280;');

}); // End DOMContentLoaded