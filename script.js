"use strict";

/* ==========================================================================
   1. SHARED REFERENCES & PREFERENCES
   ========================================================================== */
const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const toTopButton = document.getElementById("to-top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ==========================================================================
   2. IMAGE FALLBACKS (keep the layout tidy if a file is missing)
   ========================================================================== */
document.querySelectorAll("img").forEach((image) => {
  function markImageMissing() {
    image.classList.add("img-missing");
    if (image.parentElement) {
      image.parentElement.classList.add("is-image-missing");
    }
  }

  image.addEventListener("error", markImageMissing);

  // If a valid file is added later, remove the placeholder state.
  image.addEventListener("load", () => {
    image.classList.remove("img-missing");
    if (image.parentElement) {
      image.parentElement.classList.remove("is-image-missing");
    }
  });

  if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) {
    markImageMissing();
  }

  window.addEventListener("load", () => {
    if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) {
      markImageMissing();
    }
  });
});

/* ==========================================================================
   3. MOBILE MENU
   ========================================================================== */
function openMenu() {
  header.classList.add("nav-open");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
  header.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (header.classList.contains("nav-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close the menu after choosing a section.
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  // Close when clicking outside the header.
  document.addEventListener("click", (event) => {
    if (header.classList.contains("nav-open") && !header.contains(event.target)) {
      closeMenu();
    }
  });

  // Reset the menu when moving to a tablet/desktop layout.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   4. STICKY HEADER, SCROLL SPY & BACK TO TOP
   ========================================================================== */
const sections = Array.from(document.querySelectorAll("main section[id]"));

function updateScrollUI() {
  const scrollY = window.scrollY;

  // Sticky header shadow.
  header.classList.toggle("scrolled", scrollY > 12);

  // Show the back-to-top button after scrolling a little.
  if (toTopButton) {
    toTopButton.classList.toggle("is-visible", scrollY > 480);
  }

  // Highlight the section currently in view.
  let currentSection = sections.length ? sections[0].id : "";
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top + scrollY;
    if (scrollY + header.offsetHeight + 90 >= sectionTop) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + currentSection;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let scrollTicking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
    }
  },
  { passive: true }
);

window.addEventListener("load", updateScrollUI);
updateScrollUI();

if (toTopButton) {
  toTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });
}

/* ==========================================================================
   5. TYPING ANIMATION
   ========================================================================== */
const typedRole = document.getElementById("typed-role");
const roles = ["AI Automation Expert", "SEO Specialist", "WordPress Developer"];

if (typedRole) {
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      // Type the next character.
      characterIndex += 1;
      typedRole.textContent = currentRole.slice(0, characterIndex);

      if (characterIndex === currentRole.length) {
        deleting = true;
        window.setTimeout(typeLoop, 1500);
        return;
      }

      window.setTimeout(typeLoop, 82);
      return;
    }

    // Delete back to an empty line, then move to the next role.
    characterIndex -= 1;
    typedRole.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeLoop, 320);
      return;
    }

    window.setTimeout(typeLoop, 40);
  }

  if (reducedMotion.matches) {
    // Respect reduced motion: show one role without animating.
    typedRole.textContent = roles[0];
  } else {
    // Start from an empty line, then type the first role.
    typedRole.textContent = "";
    window.setTimeout(typeLoop, 650);
  }
}

/* ==========================================================================
   6. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
const revealItems = Array.from(document.querySelectorAll(".reveal"));

if (!("IntersectionObserver" in window) || reducedMotion.matches) {
  // Always show content if the browser cannot observe it.
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* ==========================================================================
   7. CERTIFICATE LIGHTBOX
   ========================================================================== */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxTriggers = Array.from(document.querySelectorAll("[data-lightbox]"));

// Every direct page region except the lightbox itself gets inert while it is open.
const pageRegions = Array.from(document.body.children).filter(
  (element) => element !== lightbox && element.tagName !== "SCRIPT"
);

let lastFocusedElement = null;

function openLightbox(trigger) {
  lastFocusedElement = trigger;

  lightboxImage.src = trigger.dataset.src || "";
  lightboxImage.alt = trigger.dataset.alt || trigger.dataset.caption || "Certificate";
  lightboxCaption.textContent = trigger.dataset.caption || "Certificate";

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");

  pageRegions.forEach((region) => {
    region.inert = true;
  });

  // Force the newly opened panel to be laid out, then move focus into it.
  // A tiny delay lets the browser finish handling the inert page regions.
  void lightbox.offsetWidth;
  window.setTimeout(() => {
    if (lightbox.classList.contains("is-open")) {
      lightboxClose.focus();
    }
  }, 60);
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");

  pageRegions.forEach((region) => {
    region.inert = false;
  });

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

if (lightbox && lightboxImage && lightboxCaption && lightboxClose) {
  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  lightboxClose.addEventListener("click", closeLightbox);

  const backdrop = lightbox.querySelector(".lightbox-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", closeLightbox);
  }

  // Keep keyboard focus on the only control inside the lightbox.
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      lightboxClose.focus();
    }
  });
}

// One Escape handler covers both the lightbox and the mobile menu.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (lightbox && lightbox.classList.contains("is-open")) {
    event.preventDefault();
    closeLightbox();
    return;
  }

  if (header.classList.contains("nav-open")) {
    closeMenu();
    navToggle.focus();
  }
});

/* ==========================================================================
   8. CONTACT FORM (front-end only, no backend)
   ========================================================================== */
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("name-error"),
    validate: (value) => value.trim().length > 0,
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
    validate: (value) => value.trim().length > 0,
  },
};

function setFieldError(field, hasError) {
  field.error.hidden = !hasError;
  field.input.classList.toggle("has-error", hasError);
  field.input.setAttribute("aria-invalid", hasError ? "true" : "false");
}

function hideStatus() {
  if (formStatus) {
    formStatus.textContent = "";
    formStatus.classList.remove("is-visible");
  }
}

if (contactForm && formStatus) {
  // Clear an error as soon as the visitor starts fixing that field.
  Object.values(fields).forEach((field) => {
    if (!field.input || !field.error) {
      return;
    }

    field.input.addEventListener("input", () => {
      setFieldError(field, false);
      hideStatus();
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideStatus();

    let firstInvalidField = null;

    Object.values(fields).forEach((field) => {
      if (!field.input || !field.error) {
        return;
      }

      const isValid = field.validate(field.input.value);
      setFieldError(field, !isValid);

      if (!isValid && !firstInvalidField) {
        firstInvalidField = field.input;
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    // No backend: clear the form and show a friendly confirmation.
    contactForm.reset();

    Object.values(fields).forEach((field) => {
      if (field.input && field.error) {
        setFieldError(field, false);
      }
    });

    formStatus.textContent =
      "Thank you! Your message has been received, Rayyan will get back to you soon.";
    formStatus.classList.add("is-visible");
    formStatus.focus({ preventScroll: true });
    formStatus.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "nearest",
    });
  });
}

/* ==========================================================================
   9. CARD PRESS-TILT
   One reusable effect for every element with the "tilt-card" class.
   ========================================================================== */
function initTiltCards() {
  const cards = Array.from(document.querySelectorAll(".tilt-card"));
  if (!cards.length) return;

  const MAX_TILT = 12; // degrees
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  function canTilt() {
    return finePointer.matches && !reducedMotion.matches;
  }

  cards.forEach((card) => {
    // Soft light spot injected once, so it cannot clash with existing CSS decorations.
    const glow = document.createElement("span");
    glow.className = "tilt-glow";
    glow.setAttribute("aria-hidden", "true");
    card.appendChild(glow);

    let resetTimer = 0;

    function tiltCard(event) {
      if (!canTilt()) return;

      // Let the reveal animation finish before taking over the transform.
      if (card.classList.contains("reveal") && !card.classList.contains("is-visible")) return;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      // -1 = left/top, 0 = center, 1 = right/bottom.
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const offsetX = x * 2 - 1;
      const offsetY = y * 2 - 1;

      window.clearTimeout(resetTimer);
      card.classList.add("is-tilting");

      // 140ms keeps the movement smooth as it follows the cursor.
      card.style.transition = "transform 140ms ease-out, box-shadow 140ms ease-out";
      card.style.transform =
        "perspective(1000px) " +
        "rotateX(" + (-offsetY * MAX_TILT) + "deg) " +
        "rotateY(" + (offsetX * MAX_TILT) + "deg) " +
        "scale(0.975) translateY(var(--tilt-lift, -4px))";

      // Move the light spot and the shadow toward the cursor.
      card.style.setProperty("--tilt-glow-x", (x * 100) + "%");
      card.style.setProperty("--tilt-glow-y", (y * 100) + "%");
      card.style.setProperty("--tilt-glow-opacity", "1");
      card.style.setProperty("--tilt-shadow-x", (offsetX * 16) + "px");
      card.style.setProperty("--tilt-shadow-y", (18 + offsetY * 10) + "px");
    }

    function resetCard() {
      window.clearTimeout(resetTimer);
      card.classList.remove("is-tilting");

      // Ease back to flat with a gentle overshoot (bounce).
      card.style.transition =
        "transform 460ms cubic-bezier(0.34, 1.4, 0.64, 1), box-shadow 460ms ease";
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)";
      card.style.setProperty("--tilt-glow-opacity", "0");
      card.style.setProperty("--tilt-shadow-x", "0px");
      card.style.setProperty("--tilt-shadow-y", "18px");

      // Hand control back to the normal CSS after the return animation.
      resetTimer = window.setTimeout(() => {
        card.style.transition = "";
        card.style.transform = "";
        card.style.removeProperty("--tilt-glow-opacity");
      }, 500);
    }

    card.addEventListener("pointermove", tiltCard);
    card.addEventListener("pointerleave", resetCard);
    card.addEventListener("pointercancel", resetCard);
  });
}

initTiltCards();
