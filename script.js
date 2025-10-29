// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Learn More button functionality
const learnMoreBtn = document.getElementById('learnMore');
if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', function () {
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Simple validation
        if (name.trim() && email.trim() && message.trim()) {
            // Show success message
            formFeedback.textContent = 'Thank you! Your message has been sent successfully.';
            formFeedback.style.color = '#4ade80';
            formFeedback.style.display = 'block';

            // Reset form
            this.reset();

            // Clear message after 5 seconds
            setTimeout(() => {
                formFeedback.textContent = '';
                formFeedback.style.display = 'none';
            }, 5000);

            console.log('Form submitted:', { name, email, message });
        } else {
            // Show error message
            formFeedback.textContent = 'Please fill in all fields.';
            formFeedback.style.color = '#ef4444';
            formFeedback.style.display = 'block';
        }
    });
}

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and other elements for animation
document.querySelectorAll('.feature-card, .about-item, .capability').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    let current = '';

    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.opacity = '0.8';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.opacity = '1';
            link.style.borderBottom = '2px solid white';
        } else {
            link.style.borderBottom = 'none';
        }
    });
});

// Mobile menu toggle (optional enhancement)
// This can be added if you want to implement a hamburger menu for mobile devices
document.addEventListener('DOMContentLoaded', function () {
    console.log('Claude Haiku 4.5 Portfolio Website Loaded');
});
