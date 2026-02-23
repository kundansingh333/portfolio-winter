// ===================================
// Initialize AOS (Animate On Scroll)
// ===================================
document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 1000,
    easing: "ease-out-cubic",
    once: true,
    offset: 50,
    delay: 100,
  });
});

// ===================================
// Typing Animation for Hero Title
// ===================================
const typingTexts = [
  "MERN Stack Engineer",
  "System Design Expert",
  "Full Stack Developer",
  "Backend Architect",
  "Performance Optimizer",
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
  const currentText = typingTexts[textIndex];
  const typedElement = document.getElementById("typed-text");

  if (!typedElement) return;

  if (isDeleting) {
    typedElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typedElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === currentText.length) {
    // Finished typing, wait before deleting
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Finished deleting, move to next text
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    typingSpeed = 500;
  }

  setTimeout(typeText, typingSpeed);
}

// Start typing animation when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(typeText, 1000);
});

// ===================================
// Smooth Scrolling for Navigation Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });

      // Close mobile menu if open
      const navbarCollapse = document.querySelector(".navbar-collapse");
      if (navbarCollapse.classList.contains("show")) {
        navbarCollapse.classList.remove("show");
      }
    }
  });
});

// ===================================
// Navbar Background on Scroll
// ===================================
let lastScroll = 0;
const navbar = document.querySelector(".glass-nav");

window.addEventListener("scroll", function () {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.style.background = "rgba(17, 24, 39, 0.95)";
    navbar.style.backdropFilter = "blur(20px)";
  } else {
    navbar.style.background = "rgba(17, 24, 39, 0.7)";
    navbar.style.backdropFilter = "blur(10px)";
  }

  lastScroll = currentScroll;
});

// ===================================
// Active Navigation Link on Scroll
// ===================================
const sections = document.querySelectorAll("section[id]");

function highlightNavigation() {
  const scrollPosition = window.pageYOffset + 200;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (
      navLink &&
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
      });
      navLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNavigation);

// ===================================
// Skills Progress Bar Animation
// ===================================
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progress = entry.target.getAttribute("data-progress");
          entry.target.style.width = progress + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  skillBars.forEach((bar) => {
    observer.observe(bar);
  });
}

// Initialize skill bars animation
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(animateSkillBars, 500);
});

// ===================================
// Contact Form Validation & Submission
// ===================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get form elements
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const buttonText = submitButton.querySelector(".btn-text");
    const buttonLoader = submitButton.querySelector(".btn-loader");
    const formMessage = document.getElementById("formMessage");

    // Reset validation
    contactForm.classList.remove("was-validated");
    formMessage.className = "form-message";
    formMessage.style.display = "none";

    // Validate form
    let isValid = true;

    // Name validation
    if (nameInput.value.trim() === "") {
      nameInput.classList.add("is-invalid");
      isValid = false;
    } else {
      nameInput.classList.remove("is-invalid");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add("is-invalid");
      isValid = false;
    } else {
      emailInput.classList.remove("is-invalid");
    }

    // Subject validation
    if (subjectInput.value.trim() === "") {
      subjectInput.classList.add("is-invalid");
      isValid = false;
    } else {
      subjectInput.classList.remove("is-invalid");
    }

    // Message validation
    if (
      messageInput.value.trim() === "" ||
      messageInput.value.trim().length < 10
    ) {
      messageInput.classList.add("is-invalid");
      isValid = false;
    } else {
      messageInput.classList.remove("is-invalid");
    }

    if (!isValid) {
      return;
    }

    // Show loading state
    submitButton.disabled = true;
    buttonText.style.display = "none";
    buttonLoader.classList.remove("d-none");

    // Simulate form submission (replace with actual API call)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // In a real application, you would send the data to your backend here
      // Example:
      // const response = await fetch('/api/contact', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify({
      //         name: nameInput.value,
      //         email: emailInput.value,
      //         subject: subjectInput.value,
      //         message: messageInput.value
      //     })
      // });

      // Success
      formMessage.className = "form-message success";
      formMessage.innerHTML =
        '<i class="fas fa-check-circle me-2"></i>Message sent successfully! I\'ll get back to you soon.';
      formMessage.style.display = "block";

      // Reset form
      contactForm.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    } catch (error) {
      // Error
      formMessage.className = "form-message error";
      formMessage.innerHTML =
        '<i class="fas fa-exclamation-circle me-2"></i>Failed to send message. Please try again.';
      formMessage.style.display = "block";
    } finally {
      // Reset button state
      submitButton.disabled = false;
      buttonText.style.display = "inline";
      buttonLoader.classList.add("d-none");
    }
  });

  // Remove invalid class on input
  const formInputs = contactForm.querySelectorAll(".form-control");
  formInputs.forEach((input) => {
    input.addEventListener("input", function () {
      if (this.classList.contains("is-invalid")) {
        this.classList.remove("is-invalid");
      }
    });
  });
}

// ===================================
// Search Bar Keyboard Shortcut
// ===================================
document.addEventListener("keydown", function (e) {
  // Check for Ctrl+K or Cmd+K
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    const searchInput = document.querySelector(".search-input");
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }
});

// ===================================
// Terminal Cursor Blink Animation
// ===================================
const terminalCursors = document.querySelectorAll(".cursor-blink");
terminalCursors.forEach((cursor) => {
  setInterval(() => {
    cursor.style.opacity = cursor.style.opacity === "0" ? "1" : "0";
  }, 500);
});

// ===================================
// Project Card Hover Effects
// ===================================
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// ===================================
// Parallax Effect for Hero Section
// ===================================
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector(".hero-content");
  const cyberGrid = document.querySelector(".cyber-grid");

  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroContent.style.opacity = 1 - scrolled / window.innerHeight;
  }

  if (cyberGrid) {
    cyberGrid.style.transform = `translate(${50 + scrolled * 0.1}px, ${50 + scrolled * 0.1}px)`;
  }
});

// ===================================
// Add Glow Effect to Elements on Hover
// ===================================
function addGlowEffects() {
  const glowElements = document.querySelectorAll(
    ".tech-badge, .social-link, .project-link",
  );

  glowElements.forEach((element) => {
    element.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 0 20px rgba(0, 240, 255, 0.5)";
    });

    element.addEventListener("mouseleave", function () {
      this.style.boxShadow = "";
    });
  });
}

document.addEventListener("DOMContentLoaded", addGlowEffects);

// ===================================
// Terminal Effect for Skills Section
// ===================================
function typeTerminalLine(element, text, delay = 0) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let i = 0;
      const typing = setInterval(() => {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(typing);
          resolve();
        }
      }, 30);
    }, delay);
  });
}

// ===================================
// Timeline Animation on Scroll
// ===================================
function animateTimeline() {
  const timelineItems = document.querySelectorAll(".timeline-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-30px)";
    item.style.transition = "all 0.6s ease";
    observer.observe(item);
  });
}

document.addEventListener("DOMContentLoaded", animateTimeline);

// ===================================
// Lazy Load Images (if you add actual images)
// ===================================
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

document.addEventListener("DOMContentLoaded", lazyLoadImages);

// ===================================
// Console Easter Egg
// ===================================
console.log("%c███╗   ███╗███████╗██████╗ ███╗   ██╗", "color: #00f0ff");
console.log("%c████╗ ████║██╔════╝██╔══██╗████╗  ██║", "color: #00f0ff");
console.log("%c██╔████╔██║█████╗  ██████╔╝██╔██╗ ██║", "color: #00f0ff");
console.log("%c██║╚██╔╝██║██╔══╝  ██╔══██╗██║╚██╗██║", "color: #00f0ff");
console.log("%c██║ ╚═╝ ██║███████╗██║  ██║██║ ╚████║", "color: #00f0ff");
console.log("%c╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝", "color: #00f0ff");
console.log(
  "%c\nWelcome to my portfolio! 🚀",
  "color: #00f0ff; font-size: 16px; font-weight: bold;",
);
console.log(
  "%cLooking to hire? Check out my GitHub or send me a message!",
  "color: #9ca3af; font-size: 14px;",
);
console.log(
  "%c\nTip: Press Ctrl+K to focus the search bar",
  "color: #0099ff; font-size: 12px;",
);

// ===================================
// Performance Monitoring
// ===================================
if (window.performance) {
  window.addEventListener("load", function () {
    setTimeout(() => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(
        `%c⚡ Page loaded in ${pageLoadTime}ms`,
        "color: #27c93f; font-weight: bold;",
      );
    }, 0);
  });
}

// ===================================
// Prevent Context Menu on Project Images (Optional)
// ===================================
document.querySelectorAll(".project-image").forEach((img) => {
  img.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });
});

// ===================================
// Add Animation to Tech Badges on View
// ===================================
function animateTechBadges() {
  const badges = document.querySelectorAll(".tech-badge, .tech-tag");

  const badgeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 50);
          badgeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  badges.forEach((badge) => {
    badge.style.opacity = "0";
    badge.style.transform = "translateY(20px)";
    badge.style.transition = "all 0.4s ease";
    badgeObserver.observe(badge);
  });
}

document.addEventListener("DOMContentLoaded", animateTechBadges);

// ===================================
// Mobile Menu Close on Outside Click
// ===================================
document.addEventListener("click", function (event) {
  const navbar = document.querySelector(".navbar-collapse");
  const toggler = document.querySelector(".navbar-toggler");

  if (navbar && navbar.classList.contains("show")) {
    if (!navbar.contains(event.target) && !toggler.contains(event.target)) {
      navbar.classList.remove("show");
    }
  }
});

// ===================================
// Scroll to Top Button (Optional Enhancement)
// ===================================
function createScrollToTopButton() {
  const button = document.createElement("button");
  button.innerHTML = '<i class="fas fa-arrow-up"></i>';
  button.className = "scroll-to-top";
  button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00f0ff, #0099ff);
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    `;

  button.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 500) {
      button.style.opacity = "1";
      button.style.visibility = "visible";
    } else {
      button.style.opacity = "0";
      button.style.visibility = "hidden";
    }
  });

  button.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1) translateY(-5px)";
    this.style.boxShadow = "0 0 20px rgba(0, 240, 255, 0.5)";
  });

  button.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) translateY(0)";
    this.style.boxShadow = "0 4px 16px rgba(0, 0, 0, 0.3)";
  });

  document.body.appendChild(button);
}

document.addEventListener("DOMContentLoaded", createScrollToTopButton);

// ===================================
// Add Active State to Current Section
// ===================================
function updateActiveSection() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 200) {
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

document.addEventListener("DOMContentLoaded", updateActiveSection);

// ===================================
// Initialize All Functions
// ===================================
function init() {
  console.log("%c✓ Portfolio initialized", "color: #27c93f");
}

document.addEventListener("DOMContentLoaded", init);
