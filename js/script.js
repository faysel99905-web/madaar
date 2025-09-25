
// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initActiveNavigation();
    initFormHandling();
    initScrollAnimations();
    initParallaxEffects();
    initStickyHeader(); // Add sticky header functionality
});

// Also try window load as backup
window.addEventListener('load', function() {
    initMobileMenu();
});

// Mobile Menu Toggle - Simple and Reliable
function initMobileMenu() {
    console.log('=== MOBILE MENU INIT START ===');
    
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    console.log('Mobile toggle element:', mobileToggle);
    console.log('Nav element:', nav);
    
    if (!mobileToggle || !nav) {
        console.log('Elements not found, retrying in 100ms...');
        setTimeout(initMobileMenu, 100);
        return;
    }
    
    // Simple toggle function
    function toggleMobileMenu() {
        console.log('Toggle function called');
        const isOpen = nav.classList.contains('mobile-active');
        
        if (isOpen) {
            console.log('Closing menu');
            nav.classList.remove('mobile-active');
            mobileToggle.classList.remove('active');
        } else {
            console.log('Opening menu');
            nav.classList.add('mobile-active');
            mobileToggle.classList.add('active');
        }
    }
    
    // Remove all existing event listeners
    const newToggle = mobileToggle.cloneNode(true);
    mobileToggle.parentNode.replaceChild(newToggle, mobileToggle);
    
    // Add new event listener
    newToggle.addEventListener('click', function(e) {
        console.log('Mobile toggle clicked!');
        e.preventDefault();
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    // Close menu when clicking on links
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Link clicked, closing menu');
            nav.classList.remove('mobile-active');
            newToggle.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!newToggle.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('mobile-active');
            newToggle.classList.remove('active');
        }
    });
    
    console.log('=== MOBILE MENU INIT COMPLETE ===');
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active Navigation Highlighting
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');
    const header = document.querySelector('.header');
    
    // Function to update active navigation
    function updateActiveNav() {
        let current = '';
        const scrollPosition = window.scrollY + 150; // Offset for better detection
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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
    
    // Function to handle header scroll effect
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Update on scroll with throttling for better performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateActiveNav();
                handleHeaderScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Update on page load
    updateActiveNav();
    handleHeaderScroll();
    
    // Update on window resize
    window.addEventListener('resize', function() {
        updateActiveNav();
        handleHeaderScroll();
    });
}

// Sticky Header with Scroll-based Navigation Highlighting
function initStickyHeader() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav a');
    const sections = document.querySelectorAll('section[id]');
    
    if (!header || navLinks.length === 0 || sections.length === 0) {
        console.log('Header elements not found, retrying in 100ms...');
        setTimeout(initStickyHeader, 100);
        return;
    }
    
    // Function to update active navigation based on scroll position
    function updateActiveNavigation() {
        const scrollPosition = window.scrollY + header.offsetHeight + 100; // Offset for better detection
        
        // Find which section is currently in view
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = sectionId;
            }
        });
        
        // Update navigation active state
        navLinks.forEach(link => {
            link.classList.remove('active', 'scroll-active');
            const href = link.getAttribute('href');
            
            if (href === `#${currentSection}` || (currentSection === '' && href === '#home')) {
                link.classList.add('active', 'scroll-active');
            }
        });
        
        // Add scrolled class to header for styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Throttle scroll events for better performance
    let ticking = false;
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateActiveNavigation();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Add scroll event listener
    window.addEventListener('scroll', requestTick);
    
    // Initial call to set correct active state
    updateActiveNavigation();
    
    console.log('Sticky header with scroll-based navigation initialized');
}

// Form Handling
function initFormHandling() {
    // Application Form
    const applicationForm = document.querySelector('.application-form');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'Application submitted successfully!');
        });
        // Add real-time preview for membership application
        initMembershipPreview();
    }
    
    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'Message sent successfully!');
        });
    }
}

// Initialize Membership Preview
function initMembershipPreview() {
    const nameInput = document.querySelector('.application-form input[placeholder="Name"]');
    const idInput = document.querySelector('.application-form input[placeholder="University ID"]');
    const majorSelect = document.querySelector('.application-form select');
    
    if (nameInput) {
        nameInput.addEventListener('input', updateMembershipCard);
    }
    if (idInput) {
        idInput.addEventListener('input', updateMembershipCard);
    }
    if (majorSelect) {
        majorSelect.addEventListener('change', updateMembershipCard);
    }
}

// Update Membership Card Preview
function updateMembershipCard() {
    const nameInput = document.querySelector('.application-form input[placeholder="Name"]');
    const idInput = document.querySelector('.application-form input[placeholder="University ID"]');
    const majorSelect = document.querySelector('.application-form select');
    
    const name = nameInput ? nameInput.value : '';
    const id = idInput ? idInput.value : '';
    const major = majorSelect ? majorSelect.options[majorSelect.selectedIndex].text : '';
    
    // Update the membership card preview
    const memberNameElement = document.querySelector('.membership-card .member-info p:first-child');
    const memberIdElement = document.querySelector('.membership-card .member-info p:nth-child(2)');
    const memberMajorElement = document.querySelector('.membership-card .member-info p:last-child');
    
    if (memberNameElement) {
        memberNameElement.textContent = name || 'MEMBER NAME';
    }
    if (memberIdElement) {
        memberIdElement.textContent = id || 'University ID';
    }
    if (memberMajorElement) {
        memberMajorElement.textContent = major || 'Major';
    }
    
    // Update QR code with member data
    updateMembershipQRCode(name, id, major);
}

// Update Membership QR Code
function updateMembershipQRCode(name, id, major) {
    const qrPlaceholder = document.querySelector('.membership-card .qr-placeholder');
    if (qrPlaceholder) {
        if (name && id) {
            const memberData = `MADAAR:${name}:${id}:${major}:${new Date().getFullYear()}`;
            qrPlaceholder.innerHTML = `
                <div style="text-align: center; color: #007BFF; font-size: 0.8rem;">
                    <i class="fas fa-qrcode" style="font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                    <div style="font-weight: 600;">QR Code</div>
                    <div style="font-size: 0.6rem; opacity: 0.8;">${memberData.substring(0, 15)}...</div>
                </div>
            `;
        } else {
            qrPlaceholder.innerHTML = `
                <div style="text-align: center; color: #007BFF; font-size: 0.8rem;">
                    <i class="fas fa-qrcode" style="font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                    <div style="font-weight: 600;">QR Code</div>
                    <div style="font-size: 0.6rem; opacity: 0.8;">Scan to verify</div>
                </div>
            `;
        }
    }
}

// Handle Form Submission
function handleFormSubmission(form, successMessage) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission (replace with actual API call)
    console.log('Form data:', data);
    
    // Show success message
    showNotification(successMessage, 'success');
    
    // Reset form
    form.reset();
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#007BFF' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.course-card, .event-card, .category-card, .vision, .mission');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.glow-oval');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Button Click Effects
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        // Add ripple effect
        const button = e.target;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav.active {
        display: flex !important;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 10, 42, 0.95);
        backdrop-filter: blur(10px);
        flex-direction: column;
        padding: 2rem;
        border-top: 1px solid rgba(0, 123, 255, 0.2);
    }
    
    .nav.active ul {
        flex-direction: column;
        gap: 1rem;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
document.head.appendChild(style);

// Lazy Loading for Images (if any are added later)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Performance Optimization: Debounce scroll events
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

// Apply debouncing to scroll events
window.addEventListener('scroll', debounce(function() {
    // Any scroll-based functionality can be added here
}, 10));

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add CSS for loading state
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #0a0a2a;
        z-index: 9997;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: 'Madaar';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #007BFF;
        font-size: 2rem;
        font-weight: 700;
        z-index: 9998;
        animation: pulse 1.5s ease-in-out infinite;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
`;
document.head.appendChild(loadingStyle);
