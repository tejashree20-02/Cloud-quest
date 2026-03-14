/* ========================================
   CLOUD QUEST WORKSHOP - JAVASCRIPT
   Interactive functionality and form handling
   ======================================== */

// ========================================
// Smooth Scroll Navigation
// ========================================
/**
 * Scrolls to a specific section smoothly
 * @param {string} selector - CSS selector of target element
 */
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add click listeners to navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        scrollToSection(target);
    });
});

// ========================================
// Form Submission Handler
// ========================================
/**
 * Handles workshop registration form submission
 * Validates form data and simulates submission
 */
document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        organization: document.getElementById('organization').value,
        experience: document.getElementById('experience').value
    };

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim()) {
        alert('Please fill in all required fields (Name and Email)');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Log form data (in a real application, send to a server)
    console.log('Registration Form Submitted:', formData);

    // Show success message
    showSuccessMessage('Thank you for registering! You will receive a confirmation email shortly.');

    // Reset form
    this.reset();
});

// ========================================
// Success Message Display
// ========================================
/**
 * Displays a success message to the user
 * @param {string} message - Message to display
 */
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <span class="success-icon">✅</span>
            <p>${message}</p>
        </div>
    `;

    // Add styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .success-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #107c10, #50e6ff);
            color: white;
            padding: 20px 30px;
            border-radius: 8px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.5s ease-out;
        }

        .success-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .success-icon {
            font-size: 24px;
        }

        .success-message p {
            margin: 0;
            font-weight: 500;
        }

        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @media (max-width: 768px) {
            .success-message {
                top: auto;
                bottom: 20px;
                right: 20px;
                left: 20px;
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(successDiv);

    // Auto-remove message after 5 seconds
    setTimeout(() => {
        successDiv.style.opacity = '0';
        successDiv.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => successDiv.remove(), 500);
    }, 5000);
}

// ========================================
// Intersection Observer for Scroll Animations
// ========================================
/**
 * Observes elements entering viewport and applies fade-in animation
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply observer to section elements
document.querySelectorAll('.agenda-item, .detail-card, .organizer-card').forEach(element => {
    observer.observe(element);
});

// ========================================
// Active Navigation Link Indicator
// ========================================
/**
 * Updates the active navigation link based on scroll position
 */
window.addEventListener('scroll', function () {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Add Active Link Styling
// ========================================
const activeStyle = document.createElement('style');
activeStyle.innerHTML = `
    .nav-link.active {
        color: var(--azure-secondary);
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeStyle);

// ========================================
// Mobile Menu Toggle (Optional for future enhancement)
// ========================================
/**
 * Creates and manages mobile menu functionality
 */
function initMobileMenu() {
    const navbar = document.querySelector('.navbar .container');
    const navLinks = document.querySelector('.nav-links');

    // Check if mobile menu already exists
    if (!document.querySelector('.menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';

        // Insert after logo
        navbar.appendChild(menuToggle);

        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('mobile-active');
            menuToggle.classList.toggle('active');
        });

        // Add styles
        const mobileStyle = document.createElement('style');
        mobileStyle.innerHTML = `
            .menu-toggle {
                display: none;
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                padding: 10px;
            }

            @media (max-width: 768px) {
                .menu-toggle {
                    display: block;
                }

                .nav-links {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: linear-gradient(135deg, #0078d4, #1084d7);
                    flex-direction: column;
                    gap: 15px;
                    padding: 20px;
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease-out;
                }

                .nav-links.mobile-active {
                    max-height: 400px;
                }
            }
        `;
        document.head.appendChild(mobileStyle);
    }
}

// Initialize mobile menu on page load
document.addEventListener('DOMContentLoaded', initMobileMenu);

// ========================================
// Page Load Animation
// ========================================
/**
 * Animates page elements on initial load
 */
window.addEventListener('load', function () {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// Dark Mode Toggle (Optional Enhancement)
// ========================================
/**
 * Implements light/dark mode toggle functionality
 */
function initDarkModeToggle() {
    // Check if user prefers dark mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (prefersDark) {
        // Apply dark mode styles
        const darkModeStyle = document.createElement('style');
        darkModeStyle.innerHTML = `
            :root.dark-mode {
                --text-dark: #e0e0e0;
                --text-light: #1a1a1a;
                --dark-bg: #1a1a1a;
                --light-bg: #2d2d2d;
                --border-color: #404040;
            }

            body.dark-mode {
                background-color: #1a1a1a;
                color: #e0e0e0;
            }

            body.dark-mode .hero {
                background: linear-gradient(135deg, #1084d7, #0063b1, #004a8a);
            }

            body.dark-mode .organizer-card {
                background: #2d2d2d;
                color: #e0e0e0;
            }

            body.dark-mode .contact-form {
                background: rgba(255, 255, 255, 0.05);
            }

            body.dark-mode .footer {
                background: #0d0d0d;
            }
        `;
        document.head.appendChild(darkModeStyle);
    }
}

// Initialize dark mode on page load
document.addEventListener('DOMContentLoaded', initDarkModeToggle);

// ========================================
// Utility: Log Page Analytics
// ========================================
/**
 * Logs user interactions for analytics
 */
function logPageEvent(eventName, eventData = {}) {
    console.log(`[Event] ${eventName}:`, {
        timestamp: new Date().toISOString(),
        url: window.location.href,
        ...eventData
    });
}

// Track page load
logPageEvent('page_load', {
    title: document.title,
    userAgent: navigator.userAgent
});

// Track link clicks
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function () {
        logPageEvent('link_click', {
            href: this.href,
            text: this.textContent
        });
    });
});

// ========================================
// Performance: Lazy Load Images
// ========================================
/**
 * Implements lazy loading for images (future enhancement)
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading on DOM ready
document.addEventListener('DOMContentLoaded', initLazyLoading);

// ========================================
// Custom Console Greeting
// ========================================
console.log(`
╔════════════════════════════════════════╗
║  🚀 Cloud Quest - Azure Workshop 🚀    ║
║  Welcome to the workshop website!       ║
║  Built with ❤️ by Azure Community       ║
╚════════════════════════════════════════╝
`);
