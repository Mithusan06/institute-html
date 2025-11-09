// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navRight = document.querySelector('.nav-right');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        if (navRight) {
            navRight.classList.toggle('active');
        }
    });
}

// Workshop Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const categoryButtons = document.querySelectorAll('.category-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Here you can add logic to show different workshop content based on tab
        const tabName = button.getAttribute('data-tab');
        console.log('Active tab:', tabName);
    });
});

// Category Buttons
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Here you can add logic to show different workshop details
        console.log('Active category:', button.textContent);
    });
});

// Testimonials Slider
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
const testimonialsTrack = document.querySelector('.testimonials-track');

if (prevBtn && nextBtn && testimonialsTrack) {
    let scrollAmount = 0;

    nextBtn.addEventListener('click', () => {
        const cardWidth = testimonialsTrack.querySelector('.testimonial-card').offsetWidth + 30;
        scrollAmount += cardWidth;

        if (scrollAmount > testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth) {
            scrollAmount = testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth;
        }

        testimonialsTrack.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        const cardWidth = testimonialsTrack.querySelector('.testimonial-card').offsetWidth + 30;
        scrollAmount -= cardWidth;

        if (scrollAmount < 0) {
            scrollAmount = 0;
        }

        testimonialsTrack.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                if (hamburger && hamburger.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    if (navRight) {
                        navRight.classList.remove('active');
                    }
                }
            }
        }
    });
});

// Form Submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);

        // Here you would normally send the data to a server
        console.log('Form submitted:', Object.fromEntries(formData));

        // Show success message
        alert('Thank you for your inquiry! We will be in touch shortly.');
        contactForm.reset();
    });
}

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Mobile Menu Styles
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            padding: 20px;
            box-shadow: 0 5px 10px rgba(0,0,0,0.1);
            z-index: 999;
        }

        .nav-right.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            padding: 20px;
            box-shadow: 0 5px 10px rgba(0,0,0,0.1);
            margin-top: 200px;
            z-index: 998;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);

// Auto-play testimonial slider (optional)
let autoSlideInterval;
const startAutoSlide = () => {
    autoSlideInterval = setInterval(() => {
        if (nextBtn) {
            nextBtn.click();
        }
    }, 5000); // Change slide every 5 seconds
};

const stopAutoSlide = () => {
    clearInterval(autoSlideInterval);
};

// Start auto-slide on page load
if (testimonialsTrack) {
    startAutoSlide();

    // Pause auto-slide when hovering over testimonials
    testimonialsTrack.addEventListener('mouseenter', stopAutoSlide);
    testimonialsTrack.addEventListener('mouseleave', startAutoSlide);
}

// Add click events for all Enroll Now and Book a Call buttons
document.querySelectorAll('.btn-dark, .btn-primary-large').forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for your interest! This would redirect to the enrollment page.');
    });
});

document.querySelectorAll('.btn-secondary-large').forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for your interest! This would open the booking calendar.');
    });
});

// Console welcome message
console.log('%c Welcome to Home School Academy! ', 'background: #1e2a4a; color: white; font-size: 20px; padding: 10px;');
console.log('Website loaded successfully!');
