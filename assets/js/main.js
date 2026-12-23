/* ==========================================================================
   Nabila Sharif — Personal Portfolio
   Vanilla JavaScript: Theme, Navigation, Scroll Reveal, Resume Fallback,
   Asset Hydration, Copy Helpers, & Honest Contact Form Validation
   ========================================================================== */

(() => {
  "use strict";

  const THEME_KEY = "nabila-portfolio-theme";
  const DARK_THEME = "nabila-dark";
  const LIGHT_THEME = "nabila-light";
  const EMAIL = "nabilasharif1245@gmail.com";

  const assets = window.PORTFOLIO_ASSETS || {
    profile: false,
    hospital: false,
    mediconnect: false,
    campus: false,
    resume: false,
    resumePath: "/resume/Nabila-Sharif-Resume.pdf",
    profilePath: "/images/profile.png",
    hospitalPath: "/images/hospital-project.png",
    mediconnectPath: "/images/mediconnect.png",
    campusPath: "/images/campus-hub.png"
  };

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message, variant = "info") {
    let container = document.getElementById("portfolio-toast");
    if (!container) {
      container = document.createElement("div");
      container.id = "portfolio-toast";
      container.className = "portfolio-toast";
      container.setAttribute("role", "status");
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }

    const accentBorder =
      variant === "success"
        ? "border-emerald-400/40"
        : variant === "warning"
        ? "border-amber-400/45"
        : "border-sky-400/40";

    const dotColor =
      variant === "success"
        ? "bg-emerald-400"
        : variant === "warning"
        ? "bg-amber-400"
        : "bg-sky-400";

    container.innerHTML = `
      <div class="glass-card ${accentBorder} px-4 py-3 flex items-start gap-3 text-sm">
        <span class="w-2.5 h-2.5 rounded-full ${dotColor} mt-1.5 shrink-0" aria-hidden="true"></span>
        <span class="text-primary-custom leading-snug"></span>
        <button type="button" class="ml-auto text-muted-custom hover:text-primary-custom text-xs font-semibold px-1" aria-label="Dismiss notification">✕</button>
      </div>
    `;
    container.querySelector("span.text-primary-custom").textContent = message;
    container.querySelector("button").addEventListener("click", () => {
      container.classList.remove("is-open");
    });

    container.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => container.classList.remove("is-open"), 4200);
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (daisyUI + localStorage)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const valid = theme === LIGHT_THEME ? LIGHT_THEME : DARK_THEME;
    document.documentElement.setAttribute("data-theme", valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const nextLabel =
        valid === DARK_THEME ? "Switch to light theme" : "Switch to dark theme";
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("title", nextLabel);
      btn.setAttribute("aria-pressed", String(valid === LIGHT_THEME));
    });
  }

  function initThemeToggle() {
    let saved = DARK_THEME;
    try {
      saved = localStorage.getItem(THEME_KEY) || DARK_THEME;
    } catch {
      saved = DARK_THEME;
    }
    applyTheme(saved);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current =
          document.documentElement.getAttribute("data-theme") || DARK_THEME;
        applyTheme(current === DARK_THEME ? LIGHT_THEME : DARK_THEME);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Hydrate Optional User-Supplied Images (Avoids 404 Console Errors)
     ------------------------------------------------------------------------ */
  function initOptionalAssets() {
    const slots = [
      { key: "profile", path: assets.profilePath },
      { key: "hospital", path: assets.hospitalPath },
      { key: "mediconnect", path: assets.mediconnectPath },
      { key: "campus", path: assets.campusPath }
    ];

    slots.forEach(({ key, path }) => {
      if (!assets[key] || !path) return;
      document.querySelectorAll(`[data-asset-slot="${key}"]`).forEach((wrap) => {
        const alt = wrap.getAttribute("data-asset-alt") || "Portfolio image";
        const img = document.createElement("img");
        img.src = path;
        img.alt = alt;
        img.className = "w-full h-full object-cover object-top";
        img.loading = key === "profile" ? "eager" : "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => img.remove());
        img.addEventListener("load", () => {
          const fallback = wrap.querySelector("[data-asset-fallback]");
          if (fallback) fallback.remove();
        });
        wrap.appendChild(img);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Resume Download Handler with Friendly Fallback Modal
     ------------------------------------------------------------------------ */
  function initResumeButtons() {
    const buttons = document.querySelectorAll("[data-resume-download]");
    if (!buttons.length) return;

    const modal = document.getElementById("resume-fallback-modal");

    buttons.forEach((btn) => {
      if (assets.resume) {
        btn.setAttribute("href", assets.resumePath);
        btn.setAttribute("download", "Nabila-Sharif-Resume.pdf");
      }

      btn.addEventListener("click", (e) => {
        if (assets.resume) return; // Allow native download when PDF exists
        e.preventDefault();

        if (modal && typeof modal.showModal === "function") {
          modal.showModal();
        } else {
          showToast(
            "Resume PDF has not been uploaded yet. Please add public/resume/Nabila-Sharif-Resume.pdf and rebuild.",
            "warning"
          );
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Sticky Navbar, Mobile Hamburger Menu & Active Section Tracking
     ------------------------------------------------------------------------ */
  function initNavbar() {
    const navbar = document.getElementById("site-navbar");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    // Scroll shadow state
    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile hamburger toggle
    if (menuBtn && mobileMenu) {
      const setOpen = (open) => {
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute(
          "aria-label",
          open ? "Close navigation menu" : "Open navigation menu"
        );
        mobileMenu.classList.toggle("hidden", !open);
        const iconOpen = menuBtn.querySelector("[data-menu-open]");
        const iconClose = menuBtn.querySelector("[data-menu-close]");
        if (iconOpen && iconClose) {
          iconOpen.classList.toggle("hidden", open);
          iconClose.classList.toggle("hidden", !open);
        }
      };

      menuBtn.addEventListener("click", () => {
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
        setOpen(!isOpen);
      });

      // Close mobile menu after clicking a nav item
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
      });

      // Close on Escape key
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          menuBtn.focus();
        }
      });

      // Reset if resized to desktop
      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024) setOpen(false);
      });
    }

    // Active section highlight (on main portfolio page only)
    const sectionLinks = document.querySelectorAll('[data-nav-section]');
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (sectionLinks.length && sections.length && "IntersectionObserver" in window) {
      const setActive = (id) => {
        sectionLinks.forEach((link) => {
          const isMatch = link.getAttribute("data-nav-section") === id;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Copy-to-Clipboard Helpers (Email / Phone)
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy-value]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy-value");
        const label = btn.getAttribute("data-copy-label") || "Value";
        if (!value) return;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const area = document.createElement("textarea");
            area.value = value;
            area.style.position = "fixed";
            area.style.opacity = "0";
            document.body.appendChild(area);
            area.select();
            document.execCommand("copy");
            area.remove();
          }
          showToast(`${label} copied: ${value}`, "success");
        } catch {
          showToast(`Unable to copy automatically. Please copy: ${value}`, "warning");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Validation (Honest — No Fake Backend Submission)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const statusBox = document.getElementById("contact-form-status");
    const fields = {
      name: form.querySelector("#contact-name"),
      email: form.querySelector("#contact-email"),
      subject: form.querySelector("#contact-subject"),
      message: form.querySelector("#contact-message")
    };

    const setFieldError = (input, errorText) => {
      const errEl = form.querySelector(`[data-error-for="${input.id}"]`);
      input.setAttribute("aria-invalid", errorText ? "true" : "false");
      input.classList.toggle("border-rose-400", Boolean(errorText));
      if (errEl) {
        errEl.textContent = errorText || "";
        errEl.classList.toggle("hidden", !errorText);
      }
    };

    const validateEmail = (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

    Object.values(fields).forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => setFieldError(input, ""));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
        setFieldError(fields.name, "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError(fields.name, "");
      }

      if (!validateEmail(fields.email.value)) {
        setFieldError(fields.email, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(fields.email, "");
      }

      if (!fields.subject.value.trim() || fields.subject.value.trim().length < 3) {
        setFieldError(fields.subject, "Please include a short subject.");
        valid = false;
      } else {
        setFieldError(fields.subject, "");
      }

      if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
        setFieldError(
          fields.message,
          "Please write a message of at least 10 characters."
        );
        valid = false;
      } else {
        setFieldError(fields.message, "");
      }

      if (!valid) {
        if (statusBox) statusBox.classList.add("hidden");
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Honest handoff: compose a mailto link rather than faking a sent state
      const mailSubject = encodeURIComponent(fields.subject.value.trim());
      const mailBody = encodeURIComponent(
        `Hi Nabila,\n\n${fields.message.value.trim()}\n\nBest regards,\n${fields.name.value.trim()}\n${fields.email.value.trim()}`
      );
      const mailtoHref = `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`;

      if (statusBox) {
        statusBox.classList.remove("hidden");
        statusBox.innerHTML = `
          <div class="placeholder-callout flex flex-col gap-2">
            <p class="font-semibold text-primary-custom">Form validated — backend email service is not connected yet.</p>
            <p class="text-xs leading-relaxed">No message was automatically sent. You can open your email app with this drafted message pre-filled, or email <a class="underline font-medium text-primary-custom" href="mailto:${EMAIL}">${EMAIL}</a> directly.</p>
            <div class="pt-1 flex flex-wrap gap-2">
              <a href="${mailtoHref}" class="btn btn-sm btn-gradient rounded-full px-4">Open Draft in Email App</a>
            </div>
          </div>
        `;
      }
      showToast("No backend is connected — use the email draft button below.", "info");
    });
  }

  /* ------------------------------------------------------------------------
     9. Footer Year & Init
     ------------------------------------------------------------------------ */
  function initYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initOptionalAssets();
    initResumeButtons();
    initNavbar();
    initScrollReveal();
    initCopyButtons();
    initContactForm();
    initYear();
  });
})();
