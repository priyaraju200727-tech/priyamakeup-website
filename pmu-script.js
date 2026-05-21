/* ====================================
   PRIYA MAKE UP STUDIO - JAVASCRIPT
   ==================================== */

// ============ DOM ELEMENTS ============
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const scrollTop = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');

// ============ MOBILE MENU TOGGLE ============
// Toggle hamburger menu on click
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============ STICKY NAVBAR ============
// Add scrolled class to navbar when page is scrolled
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============ SMOOTH SCROLLING ============
// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ SCROLL TO TOP BUTTON ============
// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }
});

// Scroll to top when button is clicked
scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============ SCROLL ANIMATIONS ============
// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-animation');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards for animation on scroll
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.about-card, .service-card, .why-card, .gallery-item, .pricing-card');
    cards.forEach(card => {
        observer.observe(card);
    });
});

// ============ SMOOTH SCROLLING FOR BUTTONS ============
// Add smooth scroll functionality to all buttons with data-scroll attribute
const buttons = document.querySelectorAll('[data-scroll]');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-scroll');
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ CONTACT FORM HANDLING ============
// Handle contact form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const nameInput = contactForm.querySelector('input[type="text"]');
    const emailInput = contactForm.querySelector('input[type="email"]');
    const messageInput = contactForm.querySelector('textarea');
    
    const name = nameInput.value;
    const email = emailInput.value;
    const message = messageInput.value;
    
    // Simple validation
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon. 💖');
    
    // Reset form
    contactForm.reset();
});

// ============ ACTIVE NAV LINK ============
// Highlight active navigation link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============ ADD ACTIVE STYLE TO NAV LINKS ============
// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #FF1493;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ============ RIPPLE EFFECT ON BUTTONS ============
// Add ripple effect to buttons
const addRippleEffect = (button) => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        // Remove existing ripple if any
        const existingRipple = this.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
};

// Add ripple effect to all buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        addRippleEffect(button);
    });
});

// ============ ADD RIPPLE STYLES ============
// Add ripple effect CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ============ LAZY LOADING FOR IMAGES ============
// Lazy load images for better performance
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => imageObserver.observe(img));
}

// ============ BOOK NOW BUTTON FUNCTIONALITY ============
// Handle booking buttons
function handleBooking(serviceName) {
    alert(`Thank you for your interest in ${serviceName}!\n\nPlease contact us to book your appointment:\n\nPhone: 6374018422\nEmail: priyaraju200727@gmail.com\n\nWe look forward to serving you! 💄✨`);
}

// Make book now buttons functional
document.addEventListener('DOMContentLoaded', () => {
    const bookButtons = document.querySelectorAll('.pricing-card .btn');
    bookButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            const pricingCard = button.closest('.pricing-card');
            if (pricingCard) {
                const serviceTitle = pricingCard.querySelector('h3').textContent;
                handleBooking(serviceTitle);
            }
        });
    });
});

// ============ PRELOAD ANIMATIONS ============
// Preload animations on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============ PAGE TRANSITION ANIMATION ============
// Smooth page load animation
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease';
    }, 100);
});

// ============ TYPING ANIMATION FOR HEADINGS ============
// Typing animation for hero title (optional)
const typingAnimation = (element, text, speed = 50) => {
    let index = 0;
    element.textContent = '';
    
    const type = () => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// Uncomment below to enable typing animation
// document.addEventListener('DOMContentLoaded', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     if (heroTitle) {
//         const originalText = heroTitle.textContent;
//         typingAnimation(heroTitle, originalText);
//     }
// });

// ============ COUNTER ANIMATION ============
// Animate numbers on scroll (optional feature)
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current);
            requestAnimationFrame(counter);
        } else {
            element.textContent = target;
        }
    };
    
    counter();
};

// ============ PARTICLE EFFECT ON HOVER ============
// Add subtle particle effect on service cards
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Optional: Add glow effect
            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });
});

// ============ CONSOLE GREETING ============
// Fun message in console
console.log('%c✨ Welcome to Priya Make Up Studio! ✨', 'color: #FF1493; font-size: 20px; font-weight: bold;');
console.log('%cGlow with Confidence - Professional Makeup & Beauty Services', 'color: #B76E79; font-size: 14px;');
console.log('%c📞 Call: 6374018422 | 📧 Email: priyaraju200727@gmail.com', 'color: #FF1493; font-size: 12px;');
console.log('%cThank you for visiting! 💄💖', 'color: #FF69B4; font-size: 12px;');

// ============ PERFORMANCE OPTIMIZATION ============
// Debounce function for scroll events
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

// Apply debounce to scroll event listeners if needed
const debouncedScroll = debounce(() => {
    // Performance-critical scroll operations here
}, 100);

// ============ ACCESSIBILITY FEATURES ============
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============ SMOOTH SCROLL BEHAVIOR FOR INTERNAL LINKS ============
// Ensure all internal links scroll smoothly
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
