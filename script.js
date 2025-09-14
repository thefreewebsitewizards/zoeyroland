// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const heroTitle = document.getElementById('hero-title');
const aboutTitle = document.getElementById('about-title');
const heroBackground = document.querySelector('.hero-background');
const carousel = document.getElementById('modeling-carousel');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dots = document.querySelectorAll('.dot');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Typewriter animation function
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typewriter animations when page loads
window.addEventListener('load', () => {
    // Hero title typewriter
    setTimeout(() => {
        typeWriter(heroTitle, 'Zoey Roland', 150);
    }, 500);
});

// Parallax scrolling effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = heroBackground;
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // About section animations
            if (element.classList.contains('about-image')) {
                element.classList.add('slide-in-left');
            }
            if (element.classList.contains('about-text')) {
                element.classList.add('slide-in-right');
                // Trigger about title typewriter
                const aboutTitleElement = element.querySelector('#about-title');
                if (aboutTitleElement && !aboutTitleElement.innerHTML) {
                    setTimeout(() => {
                        typeWriter(aboutTitleElement, 'About Me', 120);
                    }, 300);
                }
            }
            
            // Portfolio sections animations
            if (element.classList.contains('portfolio-section')) {
                element.classList.add('fade-in-up');
            }
            
            // iPhone mockups animations
            if (element.classList.contains('iphone-mockup')) {
                setTimeout(() => {
                    element.classList.add('fade-in-up');
                }, Math.random() * 200);
            }
            
            // Slambook galleries animations
            if (element.classList.contains('slambook-gallery')) {
                setTimeout(() => {
                    element.classList.add('fade-in-up');
                }, Math.random() * 300);
            }
        }
    });
}, observerOptions);

// Observe elements for animations
document.addEventListener('DOMContentLoaded', () => {
    // Observe about section elements
    const aboutImage = document.querySelector('.about-image');
    const aboutText = document.querySelector('.about-text');
    if (aboutImage) observer.observe(aboutImage);
    if (aboutText) observer.observe(aboutText);
    
    // Observe portfolio sections
    document.querySelectorAll('.portfolio-section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe iPhone mockups
    document.querySelectorAll('.iphone-mockup').forEach(mockup => {
        observer.observe(mockup);
    });
    
    // Observe slambook galleries
    document.querySelectorAll('.slambook-gallery').forEach(gallery => {
        observer.observe(gallery);
    });
});

// Carousel functionality
let currentSlide = 0;
const totalSlides = 3;

function updateCarousel() {
    const track = document.querySelector('.carousel-track');
    if (track) {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Carousel event listeners
if (nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide);
}

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        updateCarousel();
    });
});

// Auto-play carousel
let autoPlayInterval = setInterval(nextSlide, 5000);

// Pause auto-play on hover
if (carousel) {
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 5000);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Sakura Animation
function createSakura() {
    const sakuraContainer = document.getElementById('sakuraContainer');
    const sakuraEmojis = ['🌸'];
    const sizes = ['small', '', 'large'];
    
    function addSakura() {
        const sakura = document.createElement('div');
        sakura.className = `sakura ${sizes[Math.floor(Math.random() * sizes.length)]}`;
        sakura.textContent = sakuraEmojis[Math.floor(Math.random() * sakuraEmojis.length)];
        
        // Random starting position
        sakura.style.left = Math.random() * 100 + '%';
        sakura.style.animationDuration = (Math.random() * 3 + 8) + 's';
        sakura.style.animationDelay = Math.random() * 2 + 's';
        
        // Add swing animation randomly
        if (Math.random() > 0.5) {
            sakura.style.animation += ', sakuraSwing 3s ease-in-out infinite';
        }
        
        sakuraContainer.appendChild(sakura);
        
        // Remove sakura after animation
        setTimeout(() => {
            if (sakura.parentNode) {
                sakura.parentNode.removeChild(sakura);
            }
        }, 12000);
    }
    
    // Create initial sakura
    for (let i = 0; i < 5; i++) {
        setTimeout(addSakura, i * 1000);
    }
    
    // Continue creating sakura
    setInterval(addSakura, 2000);
}

// Initialize sakura animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    createSakura();
});

// Add hover effects to images
document.addEventListener('DOMContentLoaded', () => {
    // Gallery images hover effect
    document.querySelectorAll('.gallery-image').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(1deg)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Carousel images hover effect
    document.querySelectorAll('.carousel-image').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Optimize scroll performance
let ticking = false;

function updateScrollEffects() {
    const scrolled = window.pageYOffset;
    
    // Navbar effect
    if (scrolled > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Parallax effect
    const parallax = heroBackground;
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

// Add touch support for mobile carousel
let startX = 0;
let endX = 0;

if (carousel) {
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
}

function handleSwipe() {
    const threshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        }
    });
});

// Observe all images with data-src attribute
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Add error handling for missing images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
    });
});

// Performance optimization: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Recalculate carousel position on resize
        updateCarousel();
    }, 250);
});