// ===== Smooth Scroll & Navigation =====
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);

    // ===== Scroll Reveal Animation =====
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ===== Animated Counter for Stats =====
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            stat.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.textContent = target;
                        }
                    };
                    
                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }

    // ===== Parallax Effect =====
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 1.5;
        }
    });

    // ===== Gradient Animation Enhancement =====
    const animatedGradient = document.querySelector('.animated-gradient');
    let gradientRotation = 0;
    
    function animateGradient() {
        gradientRotation += 0.1;
        if (animatedGradient) {
            animatedGradient.style.transform = `translate(${Math.sin(gradientRotation) * 10}%, ${Math.cos(gradientRotation) * 10}%) rotate(${gradientRotation}deg)`;
        }
        requestAnimationFrame(animateGradient);
    }
    
    animateGradient();

    // ===== Service Card Hover Effect =====
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===== Portfolio Card Animations =====
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    portfolioCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('mouseenter', () => {
            portfolioCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.5';
                    otherCard.style.transform = 'scale(0.95)';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            portfolioCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = 'scale(1)';
            });
        });
    });

    // ===== Testimonial Cards Stagger Animation =====
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });

    // ===== Contact Form Handling =====
    const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const btnText = submitBtn.querySelector(".btn-text");

    submitBtn.classList.add("loading");
    btnText.textContent = "Sending...";


    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    // Basic validation
    if (!name || !email || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }

    

    // Show loading message
    showFormMessage('Sending...', 'success');

    const data = { name, email, phone, service, message };

    try {
        const response = await fetch("https://script.google.com/macros/s/AKfycbxSG2eWkpsbJjee173UyQo5a8ywbkCTXOkqWyzXndQNqi44UMs_FF7JMbABruIxb5Wn0A/exec", {
            method: "POST",
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.status === "success") {
            showSuccessModal();
            contactForm.reset();
            setTimeout(() => {
                submitBtn.classList.remove("loading");
                btnText.textContent = "Send Message";
            }, 1500);
        } else {
            showFormMessage('Something went wrong. Try again.', 'error');
        }

    } catch (error) {
        showFormMessage('Network error. Try again later.', 'error');
    }
});

function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
}


    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Add Glow Effect on Button Hover =====
    const glowButtons = document.querySelectorAll('.glow-effect');
    
    glowButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            button.style.setProperty('--mouse-x', `${x}px`);
            button.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ===== Cursor Trail Effect (Optional Enhancement) =====
    let cursorTrail = [];
    const trailLength = 10;
    
    document.addEventListener('mousemove', (e) => {
        cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
        
        if (cursorTrail.length > trailLength) {
            cursorTrail.shift();
        }
    });

    // ===== Typing Effect for Hero Title (Optional) =====
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        heroTitle.style.opacity = '0';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.animation = 'fadeInUp 1s ease forwards';
        }, 300);
    }

    // ===== Add Loading Animation =====
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Trigger initial reveal animations
        setTimeout(() => {
            const initialReveals = document.querySelectorAll('.hero-content .reveal-up');
            initialReveals.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('active');
                }, index * 150);
            });
        }, 100);
    });

    // ===== Intersection Observer for Performance =====
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));

    // ===== Add Scroll Progress Indicator =====
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #6366F1, #8B5CF6);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = `${scrolled}%`;
        });
    };
    
    createScrollProgress();

    // ===== Add Floating Animation to Icons =====
    const icons = document.querySelectorAll('.service-icon, .why-icon, .contact-icon');
    
    icons.forEach((icon, index) => {
        icon.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
    });

    // Add float keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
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
    `;
    document.head.appendChild(style);

    // ===== Performance Optimization: Debounce Scroll Events =====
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

    // Apply debounce to scroll-heavy functions
    const debouncedHighlight = debounce(highlightNavLink, 100);
    window.removeEventListener('scroll', highlightNavLink);
    window.addEventListener('scroll', debouncedHighlight);

    // ===== Add Easter Egg: Konami Code =====
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            document.body.style.animation = 'rainbow 2s linear infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
        }
    });

    const rainbowStyle = document.createElement('style');
    rainbowStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(rainbowStyle);

    console.log('%c🚀 The Rahul Effect - Premium AI Solutions', 'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #6366F1, #8B5CF6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%cWebsite loaded successfully! Ready to transform your business with AI.', 'font-size: 14px; color: #94A3B8;');
});


// ===== Flower Raining Animation =====

window.addEventListener("load", () => {
    const container = document.querySelector(".petals-container");
    if (!container) return;
  
    const rainFlower = "./images/flower1.png";   // global rain
    const floatFlower = "./images/flower2.png";  // hero floating
  
    // 🌧️ Light rain everywhere
    function createRain() {
      const flower = document.createElement("div");
      flower.classList.add("flower", "rain");
      flower.style.backgroundImage = `url('${rainFlower}')`;
  
      flower.style.left = Math.random() * window.innerWidth + "px";
      const duration = 8 + Math.random() * 6;
      flower.style.animationDuration = duration + "s";
  
      container.appendChild(flower);
      setTimeout(() => flower.remove(), duration * 1000);
    }
  
    // 🌬️ Floating only in hero (top)
    function createFloat() {
        if (window.scrollY > 600) return;
      
        const flower = document.createElement("div");
        flower.classList.add("flower", "float");
        flower.style.backgroundImage = `url('${floatFlower}')`;
      
        // Random spawn inside hero
        let x = Math.random() * window.innerWidth;
        let y = 100 + Math.random() * 300;
      
        const size = 20 + Math.random() * 20;
        flower.style.width = size + "px";
        flower.style.height = size + "px";
      
        container.appendChild(flower);
      
        // Random wind velocity
        let vx = -0.3 + Math.random() * 0.6; // left/right drift
        let vy = -0.2 + Math.random() * 0.4; // up/down drift
        let rotation = Math.random() * 360;
        let vr = -0.5 + Math.random();       // rotation speed
      
        const lifetime = 6000 + Math.random() * 4000;
        const start = performance.now();
      
        function animate(t) {
          const elapsed = t - start;
      
          // Gentle turbulence
          vx += (-0.05 + Math.random() * 0.1);
          vy += (-0.05 + Math.random() * 0.1);
      
          // Clamp speed so it stays smooth
          vx = Math.max(-1, Math.min(1, vx));
          vy = Math.max(-1, Math.min(1, vy));
      
          x += vx;
          y += vy;
          rotation += vr;
          const lifeRatio = elapsed / lifetime;
            flower.style.opacity = lifeRatio < 0.1
                ? lifeRatio * 10
                : lifeRatio > 0.9
                ? (1 - lifeRatio) * 10
                : 1;
          
      
          flower.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
      
          if (elapsed < lifetime && window.scrollY < 600) {
            requestAnimationFrame(animate);
          } else {
            flower.remove();
          }
        }
      
        requestAnimationFrame(animate);
      }
      
      
      
  
    // Frequencies
    setInterval(createRain, 2200);   // light rain
    
    let floatInterval = null;

    function startFloating() {
      if (!floatInterval) {
        floatInterval = setInterval(createFloat, 800);
      }
    }
    
    function stopFloating() {
      if (floatInterval) {
        clearInterval(floatInterval);
        floatInterval = null;
      }
      document.querySelectorAll(".float").forEach(el => el.remove());
    }
    
    window.addEventListener("scroll", () => {
      if (window.scrollY < 600) startFloating();
      else stopFloating();
    });
    
    if (window.scrollY < 600) startFloating();
    

  });

  function showSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.classList.add("active");

  setTimeout(() => {
    modal.classList.remove("active");
  }, 4000);
}
