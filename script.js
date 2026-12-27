document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle?.querySelector(".theme-icon");
  const themeLabel = themeToggle?.querySelector(".theme-label");

  const getSystemTheme = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const applyTheme = (theme, persist = false) => {
    const resolved = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", resolved);

    if (persist) {
      try {
        localStorage.setItem("theme", resolved);
      } catch (e) {}
    }

    if (themeToggle) {
      const isDark = resolved === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
      if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
    }
  };

  let initialTheme = root.getAttribute("data-theme");
  if (initialTheme !== "dark" && initialTheme !== "light") {
    try {
      const saved = localStorage.getItem("theme");
      initialTheme = saved === "dark" || saved === "light" ? saved : getSystemTheme();
    } catch (e) {
      initialTheme = getSystemTheme();
    }
  }
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch (e) {}
      applyTheme(event.matches ? "dark" : "light", false);
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", onSystemChange);
    }
  }

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 130;
    let currentId = sections[0]?.id || "home";

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const emptyMessage = document.getElementById("empty-filter-msg");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
      }
    });
  });

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const subjectInput = document.getElementById("subject");
      const messageInput = document.getElementById("message");

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      let isValid = true;

      if (!nameVal) {
        setFieldError("name", "name-error", "Please enter your name.");
        isValid = false;
      } else {
        setFieldError("name", "name-error", "");
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        setFieldError("email", "email-error", "Please enter your email address.");
        isValid = false;
      } else if (!emailPattern.test(emailVal)) {
        setFieldError("email", "email-error", "Please enter a valid email format.");
        isValid = false;
      } else {
        setFieldError("email", "email-error", "");
      }

      if (!subjectVal) {
        setFieldError("subject", "subject-error", "Please enter a subject.");
        isValid = false;
      } else {
        setFieldError("subject", "subject-error", "");
      }

      if (!messageVal) {
        setFieldError("message", "message-error", "Please enter a message.");
        isValid = false;
      } else {
        setFieldError("message", "message-error", "");
      }

      if (!isValid) {
        feedback.className = "form-feedback error";
        feedback.innerHTML =
          "Validation failed. Your entered values have been kept so you can fix the highlighted fields.";
        return;
      }

      const mailtoHref =
        `mailto:bilalarifawan@gmail.com?subject=${encodeURIComponent(subjectVal)}` +
        `&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;

      feedback.className = "form-feedback demo-notice";
      feedback.innerHTML =
        `Inputs validated (demonstration only). <strong>No message was sent</strong> because this ` +
        `portfolio has no backend mailer. To send it, <a href="${mailtoHref}">open your email client</a> ` +
        `or email <a href="mailto:bilalarifawan@gmail.com">bilalarifawan@gmail.com</a>.`;
    });
  }
});
