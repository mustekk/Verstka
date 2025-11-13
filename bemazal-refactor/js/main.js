// ================================
// Bemazal Photography - Main JavaScript
// ================================

document.addEventListener('DOMContentLoaded', function() {

    // ================================
    // Mobile Menu Toggle
    // ================================
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const menuOverlay = document.getElementById('menuOverlay');
    const header = document.getElementById('header');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });
    }

    if (menuOverlay) {
        menuOverlay.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // ================================
    // Mobile Submenu Toggle
    // ================================
    const menuItems = document.querySelectorAll('.header__item');
    menuItems.forEach(item => {
        const link = item.querySelector('.header__link');
        const submenu = item.querySelector('.header__submenu');

        if (submenu && window.innerWidth <= 768) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                item.classList.toggle('active');
            });
        }
    });

    // ================================
    // Header Scroll Effect
    // ================================
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        lastScroll = currentScroll;
    });

    // ================================
    // Smooth Scroll for Anchor Links
    // ================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    if (nav.classList.contains('active')) {
                        menuToggle.classList.remove('active');
                        nav.classList.remove('active');
                        menuOverlay.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            }
        });
    });

    // ================================
    // Initialize Fancybox for Galleries
    // ================================
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind('[data-fancybox]', {
            // RTL support
            rtl: true,
            // Animation
            showClass: 'fancybox-zoomIn',
            hideClass: 'fancybox-fadeOut',
            // UI
            Toolbar: {
                display: {
                    left: ['infobar'],
                    middle: [],
                    right: ['slideshow', 'thumbs', 'close']
                }
            },
            // Slideshow
            Slideshow: {
                playOnStart: false,
                timeout: 3000
            }
        });
    }

    // ================================
    // Initialize Masonry for Image Grids
    // ================================
    const masonryGrids = document.querySelectorAll('.masonry-grid');

    if (masonryGrids.length > 0 && typeof Masonry !== 'undefined') {
        masonryGrids.forEach(grid => {
            // Wait for images to load
            imagesLoaded(grid, function() {
                new Masonry(grid, {
                    itemSelector: '.masonry-item',
                    columnWidth: '.masonry-sizer',
                    percentPosition: true,
                    // RTL support
                    isOriginLeft: false,
                    gutter: 20
                });
            });
        });
    }

    // ================================
    // Initialize Swiper Sliders
    // ================================
    const testimonialSlider = document.querySelector('.testimonials-slider');

    if (testimonialSlider && typeof Swiper !== 'undefined') {
        new Swiper('.testimonials-slider', {
            // RTL support
            direction: 'horizontal',
            rtl: true,

            // Loop
            loop: true,

            // Autoplay
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },

            // Speed
            speed: 600,

            // Effect
            effect: 'slide',

            // Pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },

            // Navigation
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            // Responsive
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 40
                }
            }
        });
    }

    // ================================
    // Lazy Loading Images
    // ================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');

                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                    }

                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ================================
    // Animations on Scroll
    // ================================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;

            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.classList.add('animated');
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run on load

    // ================================
    // Form Validation (if forms exist)
    // ================================
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('נא למלא את כל השדות הנדרשים');
            }
        });
    });

    // ================================
    // WhatsApp Floating Button (if needed)
    // ================================
    const createWhatsAppButton = () => {
        const button = document.createElement('a');
        button.href = 'https://wa.me/0585455500';
        button.className = 'whatsapp-float';
        button.target = '_blank';
        button.rel = 'noopener';
        button.innerHTML = '<i class="fab fa-whatsapp"></i>';
        button.setAttribute('aria-label', 'WhatsApp');
        document.body.appendChild(button);
    };

    // Uncomment if you want floating WhatsApp button
    // createWhatsAppButton();
});

// ================================
// Helper function for imagesLoaded (Masonry)
// ================================
function imagesLoaded(element, callback) {
    const images = element.querySelectorAll('img');
    let loadedCount = 0;
    const totalImages = images.length;

    if (totalImages === 0) {
        callback();
        return;
    }

    images.forEach(img => {
        if (img.complete) {
            loadedCount++;
            if (loadedCount === totalImages) {
                callback();
            }
        } else {
            img.addEventListener('load', () => {
                loadedCount++;
                if (loadedCount === totalImages) {
                    callback();
                }
            });
            img.addEventListener('error', () => {
                loadedCount++;
                if (loadedCount === totalImages) {
                    callback();
                }
            });
        }
    });
}
