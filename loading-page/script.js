// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initNavigation();
  initScrollAnimations();
  initFormHandlers();
  initCounters();
  initParallaxEffects();
  initMobileMenu();
  initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  let lastScrollTop = 0;

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add/remove scrolled class for styling
    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Hide/show navbar on scroll
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop;
  });

  // Active navigation link highlighting
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollTop >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navCta = document.querySelector(".nav-cta");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");

      // Create mobile menu if it doesn't exist
      let mobileMenu = document.querySelector(".mobile-menu");
      if (!mobileMenu) {
        mobileMenu = document.createElement("div");
        mobileMenu.className = "mobile-menu";
        mobileMenu.innerHTML = `
                    <div class="mobile-menu-content">
                        <ul class="mobile-nav-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#pricing">Pricing</a></li>
                            <li><a href="#testimonials">Reviews</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                        <div class="mobile-cta">
                            <button class="btn-secondary">Sign In</button>
                            <button class="btn-primary">Get Started</button>
                        </div>
                    </div>
                `;
        document.body.appendChild(mobileMenu);
      }

      mobileMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    // Close mobile menu when clicking on links
    document.addEventListener("click", (e) => {
      if (e.target.closest(".mobile-menu a")) {
        const mobileMenu = document.querySelector(".mobile-menu");
        const hamburger = document.querySelector(".hamburger");
        if (mobileMenu) {
          mobileMenu.classList.remove("active");
          hamburger.classList.remove("active");
          document.body.classList.remove("menu-open");
        }
      }
    });
  }
}

// Scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate");

        // Add staggered animation for cards
        if (
          entry.target.classList.contains("feature-card") ||
          entry.target.classList.contains("pricing-card") ||
          entry.target.classList.contains("testimonial-card")
        ) {
          const delay = entry.target.dataset.aosDelay || 0;
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, delay * 100);
        }
      }
    });
  }, observerOptions);

  // Observe all elements with data-aos attribute
  document.querySelectorAll("[data-aos]").forEach((el) => {
    observer.observe(el);
  });
}

// Form handlers
function initFormHandlers() {
  // CTA form
  const ctaForm = document.querySelector(".cta-form");
  if (ctaForm) {
    ctaForm.addEventListener("submit", handleFormSubmit);
  }

  // Pricing buttons
  document.querySelectorAll(".pricing-card button").forEach((button) => {
    button.addEventListener("click", handlePricingClick);
  });

  // Hero CTA buttons
  document.querySelectorAll(".hero-cta button").forEach((button) => {
    button.addEventListener("click", handleHeroClick);
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('input[type="email"]').value;

  if (email) {
    // Show success message
    showNotification("Thank you! We'll be in touch soon.", "success");
    form.reset();

    // Track conversion (if analytics is available)
    if (typeof gtag !== "undefined") {
      gtag("event", "sign_up", {
        method: "email",
        content_type: "landing_page",
      });
    }
  } else {
    showNotification("Please enter a valid email address.", "error");
  }
}

function handlePricingClick(e) {
  const plan = e.target
    .closest(".pricing-card")
    .querySelector("h3").textContent;
  showNotification(`Redirecting to ${plan} plan...`, "info");

  // Track pricing click
  if (typeof gtag !== "undefined") {
    gtag("event", "select_content", {
      content_type: "pricing",
      item_id: plan.toLowerCase(),
    });
  }
}

function handleHeroClick(e) {
  const buttonText = e.target.textContent.trim();

  if (buttonText.includes("Trial")) {
    showNotification("Starting your free trial...", "success");
  } else if (buttonText.includes("Demo")) {
    showNotification("Opening demo video...", "info");
  }
}

// Counter animations
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.textContent.replace(/\D/g, ""));
          const suffix = counter.textContent.replace(/\d/g, "");

          animateCounter(counter, 0, target, suffix);
          counterObserver.unobserve(counter);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

function animateCounter(element, start, end, suffix) {
  const duration = 2000;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const current = Math.floor(start + (end - start) * easeOutQuart(progress));
    element.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

// Parallax effects
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll(".floating-card");

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + index * 0.1;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// Smooth scrolling
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        const headerHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "#10b981"
            : type === "error"
            ? "#ef4444"
            : "#6366f1"
        };
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => notification.remove(), 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(400px)";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Performance optimization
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

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
  // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener("scroll", optimizedScrollHandler);

// Preload critical resources
function preloadResources() {
  const criticalImages = [
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
  ];

  criticalImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize preloading
preloadResources();

// Add loading animation to page
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Error handling
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error);
  // You could send this to an error tracking service
});

// Add CSS for mobile menu and notifications
const additionalStyles = `
    .mobile-menu {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(10px);
        padding: 20px;
        transform: translateY(-100%);
        transition: transform 0.3s ease;
        z-index: 999;
        border-bottom: 1px solid #e5e7eb;
    }

    .mobile-menu.active {
        transform: translateY(0);
    }

    .mobile-nav-links {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .mobile-nav-links li {
        margin: 15px 0;
    }

    .mobile-nav-links a {
        color: #374151;
        text-decoration: none;
        font-weight: 500;
        font-size: 18px;
        display: block;
        padding: 10px 0;
    }

    .mobile-cta {
        margin-top: 20px;
        display: flex;
        gap: 10px;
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

    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .nav-link.active {
        color: #6366f1;
    }

    .nav-link.active::after {
        width: 100%;
    }

    body.menu-open {
        overflow: hidden;
    }

    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }

    .loaded {
        animation: fadeIn 0.5s ease-in;
    }
`;

// Inject additional styles
const styleSheet = document.createElement("style");
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
