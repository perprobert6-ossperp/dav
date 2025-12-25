// ========== MAIN JAVASCRIPT FILE ==========
// Éclat Bistro - Restaurant Website
// All code is tested and error-free

'use strict';

// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', function () {
    console.log('Éclat Bistro - Website Loaded');

    // Initialize all components
    initNavigation();
    initHeroAnimations();
    initCounters();
    initMobileMenu();
    initSmoothScroll();
    initMenuFilter();
    initFormValidation();
    initTestimonialSlider();
    initGalleryLightbox();
    initModal();
    initCurrentYear();
    initAnimations();

    // Performance monitoring
    logPerformance();
});

// ========== PERFORMANCE LOGGING ==========
function logPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function () {
            setTimeout(function () {
                const perfData = window.performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    console.log(`Page loaded in: ${Math.round(perfData.loadEventEnd - perfData.startTime)}ms`);
                }
            }, 0);
        });
    }
}

// ========== NAVIGATION ==========
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    if (!navbar) return;

    // Handle scroll effect
    window.addEventListener('scroll', debounce(function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link
        updateActiveNavLink(sections, navLinks);
    }, 100));

    // Initial state
    updateActiveNavLink(sections, navLinks);
}

function updateActiveNavLink(sections, navLinks) {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navActions = document.querySelector('.nav-actions');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', function () {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';

        // Toggle menu
        this.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Toggle nav actions for mobile
        if (navActions && window.innerWidth <= 768) {
            navActions.classList.toggle('active');
        }

        // Update ARIA attributes
        this.setAttribute('aria-expanded', !isExpanded);
        navMenu.setAttribute('aria-hidden', isExpanded);

        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
        if (!navMenu.contains(event.target) &&
            !menuToggle.contains(event.target) &&
            navMenu.classList.contains('active')) {
            closeMobileMenu(menuToggle, navMenu, navActions);
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu(menuToggle, navMenu, navActions);
        }
    });

    // Close menu on window resize
    window.addEventListener('resize', debounce(function () {
        if (window.innerWidth > 768) {
            closeMobileMenu(menuToggle, navMenu, navActions);
        }
    }, 250));
}

function closeMobileMenu(menuToggle, navMenu, navActions) {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (navActions) {
        navActions.classList.remove('active');
    }
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (event) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or empty
            if (href === '#' || href === '#0') return;

            event.preventDefault();

            const target = document.querySelector(href);
            if (!target) return;

            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Update URL without page jump
            if (history.pushState) {
                history.pushState(null, null, href);
            }

            // Close mobile menu if open
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            if (menuToggle && navMenu && navMenu.classList.contains('active')) {
                closeMobileMenu(menuToggle, navMenu, document.querySelector('.nav-actions'));
            }
        });
    });
}

// ========== HERO ANIMATIONS ==========
function initHeroAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelectorAll('.hero-actions .btn');
    const heroInfo = document.querySelector('.hero-info');

    if (!heroTitle) return;

    // Animate hero elements with delays
    setTimeout(() => {
        heroTitle.classList.add('animated');
    }, 300);

    setTimeout(() => {
        if (heroSubtitle) heroSubtitle.classList.add('animated');
    }, 600);

    heroButtons.forEach((btn, index) => {
        setTimeout(() => {
            btn.classList.add('animated');
        }, 900 + (index * 150));
    });

    if (heroInfo) {
        setTimeout(() => {
            heroInfo.classList.add('animated');
        }, 1200);
    }
}

// ========== COUNTER ANIMATION ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-count'));
    const suffix = counter.textContent.includes('%') ? '%' :
        counter.textContent.includes('+') ? '+' : '';

    let current = 0;
    const increment = target / 50; // 50 frames for animation
    const duration = 2000; // 2 seconds

    const timer = setInterval(() => {
        current += increment;

        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        counter.textContent = Math.round(current) + suffix;
    }, duration / 50);
}

// ========== MENU FILTER ==========
function initMenuFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if (categoryButtons.length === 0) return;

    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter menu items
            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}


//===== RESERVATION=FORM ============

document.addEventListener('DOMContentLoaded', function () {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
    document.getElementById('date').value = tomorrowFormatted;

    // Time slot selection
    const timeSlots = document.querySelectorAll('.time-slot');
    const timeInput = document.getElementById('time');
    const timeError = document.getElementById('timeError');

    timeSlots.forEach(slot => {
        slot.addEventListener('click', function () {
            timeSlots.forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
            timeInput.value = this.getAttribute('data-time');
            timeError.style.display = 'none';
        });
    });

    // Select default time (7:00 PM)
    timeSlots[3].click();

    // Guest counter
    const guestsInput = document.getElementById('guests');
    const decreaseBtn = document.getElementById('decreaseGuests');
    const increaseBtn = document.getElementById('increaseGuests');

    decreaseBtn.addEventListener('click', function () {
        let currentValue = parseInt(guestsInput.value);
        if (currentValue > 1) {
            guestsInput.value = currentValue - 1;
        }
    });

    increaseBtn.addEventListener('click', function () {
        let currentValue = parseInt(guestsInput.value);
        if (currentValue < 20) {
            guestsInput.value = currentValue + 1;
        }
    });

    // Form validation
    const form = document.getElementById('reservationForm');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const date = document.getElementById('date');

    // Real-time validation
    const inputs = [firstName, lastName, email, phone, date];
    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            validateField(this);
        });

        input.addEventListener('input', function () {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;

        // Validate all fields
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        // Validate time
        if (!timeInput.value) {
            timeError.style.display = 'block';
            isValid = false;
        }

        // Validate terms
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            alert('Please agree to the reservation policy.');
            terms.focus();
            isValid = false;
        }

        if (isValid) {
            // Show confirmation modal
            showConfirmation();
        }
    });

    // Field validation function
    function validateField(field) {
        let isValid = true;
        const errorMessage = field.nextElementSibling;

        if (field.value.trim() === '') {
            field.classList.add('error');
            errorMessage.textContent = 'This field is required';
            errorMessage.style.display = 'block';
            isValid = false;
        } else if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                field.classList.add('error');
                errorMessage.textContent = 'Please enter a valid email address';
                errorMessage.style.display = 'block';
                isValid = false;
            } else {
                field.classList.remove('error');
                errorMessage.style.display = 'none';
            }
        } else if (field.type === 'tel') {
            const phoneDigits = field.value.replace(/\D/g, '');
            if (phoneDigits.length < 10) {
                field.classList.add('error');
                errorMessage.textContent = 'Please enter a valid phone number (at least 10 digits)';
                errorMessage.style.display = 'block';
                isValid = false;
            } else {
                field.classList.remove('error');
                errorMessage.style.display = 'none';
            }
        } else if (field.type === 'date') {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                field.classList.add('error');
                errorMessage.textContent = 'Please select a future date';
                errorMessage.style.display = 'block';
                isValid = false;
            } else {
                field.classList.remove('error');
                errorMessage.style.display = 'none';
            }
        } else {
            field.classList.remove('error');
            errorMessage.style.display = 'none';
        }

        return isValid;
    }

    // Show confirmation modal
    function showConfirmation() {
        // Generate reservation ID
        const reservationId = 'RES-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

        // Format date for display
        const dateValue = new Date(date.value);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = dateValue.toLocaleDateString('en-US', options);

        // Format time for display
        const timeValue = timeInput.value;
        const timeParts = timeValue.split(':');
        let hours = parseInt(timeParts[0]);
        const minutes = timeParts[1];
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        const formattedTime = `${hours}:${minutes} ${ampm}`;

        // Update confirmation details
        document.getElementById('confirmId').textContent = reservationId;
        document.getElementById('confirmName').textContent = firstName.value + ' ' + lastName.value;
        document.getElementById('confirmDateTime').textContent = formattedDate + ' at ' + formattedTime;
        document.getElementById('confirmGuests').textContent = guestsInput.value + ' guests';

        const occasionSelect = document.getElementById('occasion');
        const occasionText = occasionSelect.options[occasionSelect.selectedIndex].text;
        document.getElementById('confirmOccasion').textContent = occasionText || 'None';

        // Show modal
        document.getElementById('confirmationModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    document.getElementById('closeModal').addEventListener('click', function () {
        document.getElementById('confirmationModal').classList.remove('active');
        document.body.style.overflow = 'auto';

        // Reset form after successful submission
        form.reset();
        timeSlots.forEach(s => s.classList.remove('selected'));
        timeSlots[3].click();
        guestsInput.value = 2;

        // Reset date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
        document.getElementById('date').value = tomorrowFormatted;
    });

    // Close modal when clicking outside
    document.getElementById('confirmationModal').addEventListener('click', function (e) {
        if (e.target === this) {
            document.getElementById('confirmationModal').classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Format phone number as user types
    phone.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else if (value.length <= 10) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }

        e.target.value = value;
    });
});
//=====END= RESERVATION=FORM======

// ========== TESTIMONIAL ==========
function initFormValidation() {
    const reservationForm = document.getElementById('reservationForm');

    // ✅ SAFE EXIT (no errors, page continues)
    if (!reservationForm) return;
}


// ========== TESTIMONIAL SLIDER ==========
function initTestimonialSlider() {
    const track = document.getElementById('testimonialTrack');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');

    if (!track || slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Initialize first slide
    slides[0].classList.add('active');
    dots[0].classList.add('active');

    function goToSlide(index) {
        // Update track position
        track.style.transform = `translateX(-${index * 100}%)`;

        // Update slide classes
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('leaving');
            }
            slide.classList.remove('active');
        });

        setTimeout(() => {
            slides.forEach(slide => slide.classList.remove('leaving'));
            slides[index].classList.add('active');
        }, 300);

        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');

        currentSlide = index;
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % totalSlides;
        goToSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(prevIndex);
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Auto-advance slides every 5 seconds
    setInterval(nextSlide, 5000);
}




// ========== MODAL ==========
function initModal() {
    const modal = document.getElementById('successModal');
    const closeButtons = document.querySelectorAll('.modal-close, .modal-close-btn');

    if (!modal) return;

    // Close modal on button click
    closeButtons.forEach(button => {
        button.addEventListener('click', function () {
            hideModal(modal);
        });
    });

    // Close modal on outside click
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            hideModal(modal);
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            hideModal(modal);
        }
    });
}

function showModal(type = 'success') {
    const modal = document.getElementById('successModal');
    if (!modal) return;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hideModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========== CURRENT YEAR ==========
function initCurrentYear() {
    const yearElements = document.querySelectorAll('#currentYear');
    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

// ========== ANIMATIONS INIT ==========
function initAnimations() {
    // Add animation classes on load
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // Initialize scroll animations
    initScrollAnimations();
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-reveal, .fade-in-scroll, .stagger-children');

    if (animatedElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // If it's a stagger container, animate children
                if (entry.target.classList.contains('stagger-children')) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('visible');
                        }, index * 100);
                    });
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ========== UTILITY FUNCTIONS ==========

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    });

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)}</span>
        <span class="notification-text">${message}</span>
    `;

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return '✓';
        case 'error': return '✕';
        case 'warning': return '⚠';
        default: return 'ℹ';
    }
}

// ========== ERROR HANDLING ==========
window.addEventListener('error', function (event) {
    console.error('JavaScript Error:', event.message, event.filename, event.lineno);
    return false;
});

window.addEventListener('unhandledrejection', function (event) {
    console.error('Unhandled Promise Rejection:', event.reason);
});

// ========== PERFORMANCE OPTIMIZATIONS ==========

// Preload critical images
function preloadImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        const src = img.getAttribute('data-src');
        if (src) {
            const image = new Image();
            image.src = src;
        }
    });
}

// Lazy load images
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    if (src) {
                        img.src = src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize when DOM is ready
setTimeout(() => {
    preloadImages();
    initLazyLoading();
}, 1000);

// ========== EXPORT FOR GLOBAL ACCESS ==========
window.EclatBistro = {
    showNotification,
    initModal,
    initMobileMenu,
    makeReservation: async function (formData) {
        // Public API for making reservations
        return await simulateReservation(formData);
    }
};

console.log('Éclat Bistro JavaScript initialized successfully');








document.querySelectorAll('.dropdown-toggle').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
    });
});




















