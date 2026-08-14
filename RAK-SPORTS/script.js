
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) {
        loader.classList.add('loaded');
        revealElements();
        initStatsCounter();
      }
    }, 800);
  });
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });

  const scrollProgress = document.getElementById('scroll-progress');
  
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const scrollPercent = (window.scrollY / totalHeight) * 100;
      if (scrollProgress) {
        scrollProgress.style.width = `${scrollPercent}%`;
      }
    }
  });

  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));

  function initStatsCounter() {
    const statNums = document.querySelectorAll('.stat-num');
    
    statNums.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-val'));
      let count = 0;
      const speed = target / 40;
      
      const updateCount = () => {
        if (count < target) {
          count = Math.ceil(count + speed);
          if (count > target) count = target;
          stat.innerText = count;
          setTimeout(updateCount, 30);
        } else {
          stat.innerText = target;
        }
      };
      
      updateCount();
    });
  }

  const heroSection = document.getElementById('home');
  const parallaxImg = document.getElementById('hero-parallax-img');
  const heroShadow = document.getElementById('hero-shadow');
  const blobs = document.querySelectorAll('.blob');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const mouseX = (e.clientX / width) - 0.5;
      const mouseY = (e.clientY / height) - 0.5;

      if (parallaxImg) {
        parallaxImg.style.transform = `translate(${mouseX * 30}px, ${mouseY * 30}px) rotate(${mouseX * 8}deg)`;
      }
      if (heroShadow) {
        heroShadow.style.transform = `translate(${mouseX * 20}px, ${mouseY * 8}px) scale(${1 - Math.abs(mouseY) * 0.08})`;
      }
      blobs.forEach((blob, idx) => {
        const factor = (idx + 1) * 15;
        blob.style.transform = `translate(${mouseX * factor}px, ${mouseY * factor}px)`;
      });
    });
    heroSection.addEventListener('mouseleave', () => {
      if (parallaxImg) parallaxImg.style.transform = `translate(0px, 0px) rotate(2deg)`;
      if (heroShadow) heroShadow.style.transform = `translate(0px, 0px) scale(1)`;
      blobs.forEach(blob => blob.style.transform = `translate(0px, 0px)`);
    });
  }
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      
      const rotateX = -12 * ((y - (h / 2)) / (h / 2));
      const rotateY = 12 * ((x - (w / 2)) / (w / 2));
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cat === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  productCards.forEach(card => {
    const spotlight = card.querySelector('.spotlight');
    
    if (spotlight) {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotlight.style.background = `radial-gradient(circle 120px at ${x}px ${y}px, rgba(255, 255, 255, 0.08) 0%, transparent 80%)`;
      });
    }
  });
  let cartQty = 0;
  const cartCounter = document.querySelector('.cart-count');
  const addCartBtns = document.querySelectorAll('.add-to-cart-btn');
  const cartToast = document.getElementById('cart-toast');

  addCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); 
      
      cartQty++;
      if (cartCounter) {
        cartCounter.innerText = cartQty;
        cartCounter.style.transform = 'scale(1.3)';
        setTimeout(() => cartCounter.style.transform = 'scale(1)', 300);
      }
      if (cartToast) {
        cartToast.classList.add('show');
        setTimeout(() => {
          cartToast.classList.remove('show');
        }, 3000);
      }
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => btn.style.transform = 'scale(1)', 150);
    });
  });

  const wishlistBtns = document.querySelectorAll('.wishlist-btn');
  wishlistBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
      const heartIcon = btn.querySelector('i');
      if (heartIcon) {
        heartIcon.classList.toggle('fa-regular');
        heartIcon.classList.toggle('fa-solid');
      }
    });
  });

  const counterNums = document.querySelectorAll('.counter-num');
  let counterTriggered = false;

  function countUp(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    let count = 0;
    const duration = 1500; 
    const increment = target / (duration / 25);

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        clearInterval(timer);
        element.innerText = target % 1 === 0 ? target : target.toFixed(1);
      } else {
        element.innerText = target % 1 === 0 ? Math.floor(count) : count.toFixed(1);
      }
    }, 25);
  }
  const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal-fade-up');
    
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (entry.target.classList.contains('counters-container') && !counterTriggered) {
            counterTriggered = true;
            counterNums.forEach(num => countUp(num));
          }
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));
  };

  const sliderWrapper = document.getElementById('testimonials-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dotsContainer = document.getElementById('slider-dots');
  
  let slideIndex = 0;
  let autoSlideTimer;

  if (dotsContainer && slides.length > 0) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  const updateSlider = () => {
    if (sliderWrapper) {
      sliderWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;
      const dots = document.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        if (idx === slideIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
  };

  const goToSlide = (idx) => {
    slideIndex = idx;
    updateSlider();
    resetAutoPlay();
  };

  const nextSlide = () => {
    slideIndex = (slideIndex + 1) % slides.length;
    updateSlider();
  };

  const prevSlide = () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    updateSlider();
  };

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

  const startAutoPlay = () => {
    autoSlideTimer = setInterval(nextSlide, 5000);
  };

  const resetAutoPlay = () => {
    clearInterval(autoSlideTimer);
    startAutoPlay();
  };

  if (slides.length > 0) {
    startAutoPlay();
    
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
      testimonialsContainer.addEventListener('mouseover', () => clearInterval(autoSlideTimer));
      testimonialsContainer.addEventListener('mouseout', startAutoPlay);
    }
  }

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minsEl = document.getElementById('minutes');
  const secsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate.getTime() - now;

    if (difference <= 0) {
      targetDate.setDate(targetDate.getDate() + 7);
      return;
    }

    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysEl) daysEl.innerText = d.toString().padStart(2, '0');
    if (hoursEl) hoursEl.innerText = h.toString().padStart(2, '0');
    if (minsEl) minsEl.innerText = m.toString().padStart(2, '0');
    if (secsEl) secsEl.innerText = s.toString().padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown(); 
  const particlesContainer = document.getElementById('offer-particles');
  if (particlesContainer) {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('span');
      particle.classList.add('offer-particle');
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.background = Math.random() > 0.5 ? 'var(--neon-blue)' : 'var(--neon-red)';
      particle.style.position = 'absolute';
      particle.style.borderRadius = '50%';
      particle.style.opacity = Math.random() * 0.5 + 0.2;
      particle.style.filter = 'blur(1px)';
      const animDuration = Math.random() * 8 + 4;
      const delay = Math.random() * 3;
      particle.style.animation = `particle-move ${animDuration}s infinite alternate ease-in-out`;
      particle.style.animationDelay = `${delay}s`;
      
      particlesContainer.appendChild(particle);
    }
  }
  const styleSheet = document.createElement('style');
  styleSheet.type = 'text/css';
  styleSheet.innerText = `
    @keyframes particle-move {
      0% { transform: translateY(0) translateX(0) scale(1); opacity: 0.2; }
      50% { opacity: 0.6; }
      100% { transform: translateY(-50px) translateX(${Math.random() * 40 - 20}px) scale(0.8); opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedbackMessage = document.getElementById('form-message');

  if (newsletterForm && emailInput && feedbackMessage) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        feedbackMessage.innerText = 'ACCESS REJECTED: ENTER A VALID EMAIL PROTOCOL.';
        feedbackMessage.className = 'form-feedback error';
        return;
      }

      feedbackMessage.innerText = 'INTEGRATION COMPLETE. ACCESS KEY REGISTERED TO ROSTER.';
      feedbackMessage.className = 'form-feedback success';
      emailInput.value = '';

      setTimeout(() => {
        feedbackMessage.innerText = '';
      }, 5000);
    });
  }
  const scrollTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  setTimeout(revealElements, 100);
});
