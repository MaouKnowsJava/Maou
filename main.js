// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        body.setAttribute('data-theme', 'dark');
    }
    
    // Toggle theme
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add animation class
        body.classList.add('theme-changing');
        setTimeout(() => {
            body.classList.remove('theme-changing');
        }, 400);
    });
    
    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    // Initial check
    checkReveal();
    
    // Check on scroll
    window.addEventListener('scroll', checkReveal);
    
    // Horizontal scrolling for projects
    const projectsContainer = document.getElementById('projects-container');
    let isDown = false;
    let startX;
    let scrollLeft;
    let velocity = 0;
    let rafId;
    let lastX;
    let lastTime;
    
    // Mouse events for desktop
    projectsContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - projectsContainer.offsetLeft;
        scrollLeft = projectsContainer.scrollLeft;
        velocity = 0;
        lastX = e.pageX;
        lastTime = Date.now();
    });
    
    projectsContainer.addEventListener('mouseleave', () => {
        isDown = false;
    });
    
    projectsContainer.addEventListener('mouseup', () => {
        isDown = false;
        
        // Apply momentum
        if (Math.abs(velocity) > 0.5) {
            applyMomentum();
        }
    });
    
    projectsContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        
        const x = e.pageX - projectsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        projectsContainer.scrollLeft = scrollLeft - walk;
        
        // Calculate velocity for momentum
        const currentTime = Date.now();
        const deltaTime = currentTime - lastTime;
        
        if (deltaTime > 0) {
            const deltaX = e.pageX - lastX;
            velocity = deltaX / deltaTime;
        }
        
        lastX = e.pageX;
        lastTime = currentTime;
    });
    
    // Touch events for mobile
    projectsContainer.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - projectsContainer.offsetLeft;
        scrollLeft = projectsContainer.scrollLeft;
        velocity = 0;
        lastX = e.touches[0].pageX;
        lastTime = Date.now();
    });
    
    projectsContainer.addEventListener('touchend', () => {
        isDown = false;
        
        // Apply momentum on mobile
        if (Math.abs(velocity) > 0.5) {
            applyMomentum();
        }
    });
    
    projectsContainer.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - projectsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        projectsContainer.scrollLeft = scrollLeft - walk;
        
        // Calculate velocity for momentum
        const currentTime = Date.now();
        const deltaTime = currentTime - lastTime;
        
        if (deltaTime > 0) {
            const deltaX = e.touches[0].pageX - lastX;
            velocity = deltaX / deltaTime;
        }
        
        lastX = e.touches[0].pageX;
        lastTime = currentTime;
    });
    
    // Momentum scrolling
    function applyMomentum() {
        let friction = 0.95;
        
        function animateMomentum() {
            if (Math.abs(velocity) < 0.5) {
                cancelAnimationFrame(rafId);
                return;
            }
            
            projectsContainer.scrollLeft -= velocity * 10;
            velocity *= friction;
            
            rafId = requestAnimationFrame(animateMomentum);
        }
        
        animateMomentum();
    }
    
    // Mouse wheel horizontal scrolling
    projectsContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        projectsContainer.scrollLeft += e.deltaY * 0.5;
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // WhatsApp Form Submission
    const contactForm = document.getElementById('contact-form');
    const submitButton = contactForm ? contactForm.querySelector('.submit-button') : null;
    
    if (contactForm && submitButton) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Validation
            if (!name || !email || !phone || !message) {
                alert('Please fill in all fields before sending.');
                return;
            }
            
            // Phone validation (basic)
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                alert('Please enter a valid phone number.');
                return;
            }
            
            // Email validation (basic)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show sending state
            const originalText = submitButton.querySelector('span').textContent;
            submitButton.querySelector('span').textContent = 'Opening WhatsApp...';
            submitButton.disabled = true;
            submitButton.classList.add('clicked');
            
            // Format message for WhatsApp
            const whatsappMessage = `*New Message from Portfolio*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Phone:* ${encodeURIComponent(phone)}%0A%0A*Message:*%0A${encodeURIComponent(message)}%0A%0A_Message sent from maou portfolio_`;
            
            // YOUR WhatsApp number - REPLACE THIS with your actual number
            // Format: country code + number without spaces or symbols
            // Example: +1 234 567 8900 becomes 12345678900
            const yourWhatsAppNumber = '2349037471667'; // ← REPLACE WITH YOUR NUMBER
            
            // Create WhatsApp URL
            const whatsappURL = `https://wa.me/${yourWhatsAppNumber}?text=${whatsappMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappURL, '_blank');
            
            // Reset button after 2 seconds
            setTimeout(() => {
                submitButton.querySelector('span').textContent = 'Message Sent';
                submitButton.style.backgroundColor = '#25D366';
                
                // Clear form after sending
                contactForm.reset();
                
                // Reset textarea height
                const messageTextarea = document.getElementById('message');
                if (messageTextarea) {
                    messageTextarea.style.height = 'auto';
                }
                
                // Reset button after 4 seconds
                setTimeout(() => {
                    submitButton.querySelector('span').textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.classList.remove('clicked');
                    submitButton.style.backgroundColor = '';
                }, 4000);
            }, 1500);
        });
    }
    
    // Dynamic textarea height
    const messageTextarea = document.getElementById('message');
    
    if (messageTextarea) {
        messageTextarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
        
        // Initialize textarea height
        messageTextarea.dispatchEvent(new Event('input'));
    }
    
    // Skill hover effect for desktop
    if (window.matchMedia("(hover: hover)").matches) {
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.classList.add('active');
            });
            
            item.addEventListener('mouseleave', function() {
                setTimeout(() => {
                    this.classList.remove('active');
                }, 300);
            });
        });
    } else {
        // For touch devices, show all descriptions
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.classList.add('active');
        });
    }
    
    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Image loading optimization
    function optimizeImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            if (!img.getAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    }
    
    // Call image optimization
    optimizeImages();
    
    // Mobile menu toggle (for future enhancement)
    function setupMobileMenu() {
        if (window.innerWidth <= 768) {
            // Add mobile menu functionality if needed
        }
    }
    
    // Initial setup
    setupMobileMenu();
    
    // Re-setup on resize
    window.addEventListener('resize', setupMobileMenu);
});