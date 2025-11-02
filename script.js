// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Start typing effect
    initTypingEffect();
    
    // Setup navigation
    setupNavigation();
    
    // Setup scroll events
    setupScrollEvents();
    
    // Setup form submission
    setupForm();
    
    // Animate skill bars when skills section is in view
    setupSkillAnimation();
});

// Typing Effect for Tagline
function initTypingEffect() {
    const taglineElement = document.querySelector('.tagline');
    if (!taglineElement) return;

    const taglines = [
        "Educational Technologist & Creative Developer",
        "AI Enthusiast & Content Creator",
        "Web Developer & Problem Solver",
        "Lifelong Learner & Innovator"
    ];

    let currentTaglineIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let deletingSpeed = 50;
    let pauseBetween = 2000;

    function type() {
        const currentTagline = taglines[currentTaglineIndex];
        
        if (isDeleting) {
            // Deleting text
            taglineElement.textContent = currentTagline.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = deletingSpeed;
        } else {
            // Typing text
            taglineElement.textContent = currentTagline.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 100;
        }

        // Check if we've finished typing the current tagline
        if (!isDeleting && currentCharIndex === currentTagline.length) {
            // Pause at the end of typing
            typingSpeed = pauseBetween;
            isDeleting = true;
        } else if (isDeleting && currentCharIndex === 0) {
            // Move to next tagline after deleting
            isDeleting = false;
            currentTaglineIndex = (currentTaglineIndex + 1) % taglines.length;
            typingSpeed = 500; // Pause before starting next tagline
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect after a short delay
    setTimeout(type, 1000);
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Navigation click events
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            
            // Scroll to section
            document.getElementById(sectionId).scrollIntoView({ 
                behavior: 'smooth' 
            });
            
            // Update active nav link
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Setup scroll events for navbar and section highlighting
function setupScrollEvents() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    // Highlight active section in navigation
    function highlightActiveSection() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }

    // Show/hide navbar on scroll
    function handleNavbarScroll() {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = window.scrollY;
        
        // Add shadow to navbar when scrolled
        if (window.scrollY > 10) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', () => {
        highlightActiveSection();
        handleNavbarScroll();
    });

    // Initial highlight
    highlightActiveSection();
}

// Animate skill bars when skills section is in view
function setupSkillAnimation() {
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-progress');
    let animated = false;

    function animateSkills() {
        if (animated) return;
        
        const sectionTop = skillsSection.offsetTop;
        const sectionHeight = skillsSection.clientHeight;
        
        if (window.scrollY + window.innerHeight > sectionTop + 100) {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            });
            animated = true;
        }
    }

    window.addEventListener('scroll', animateSkills);
    // Initial check in case skills section is already in view
    animateSkills();
}

// Setup contact form
function setupForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show a success message
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add loading animation to skill bars
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .achievement-card, .experience-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});