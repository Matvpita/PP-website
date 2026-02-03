const siteData = {
  name: "ProPoint Plumbing Services",
  phone: "064 654 9279",
  whatsapp: "27646549279",
  address:
    "Kildrummy Mews, 2, 22 Brackenhill Rd, Paulshof, Johannesburg, 2191, South Africa",
  hours: "Open, closes 4:30 pm",
  areas:
    "Paulshof, Sandton, Lonehill, Fourways, Bryanston, Rivonia and surrounding Johannesburg North areas",
};

const buildHeader = () => `
  <header class="header">
    <div class="container nav">
      <a class="logo" href="index.html#home" aria-label="ProPoint Plumbing Services">
        <img src="assets/img/Logo.png" alt="ProPoint Plumbing Services" />
      </a>
      <nav class="nav-links">
        <a href="index.html#home" data-nav="home">Home</a>
        <a href="index.html#services" data-nav="services">Services</a>
        <a href="index.html#about" data-nav="about">About</a>
        <a href="index.html#reviews" data-nav="reviews">Reviews</a>
        <a href="index.html#contact" data-nav="contact">Contact</a>
      </nav>
      <a class="btn btn-primary" href="tel:${siteData.phone}">Call Now</a>
    </div>
  </header>
`;

const buildFooter = () => `
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <h4>${siteData.name}</h4>
        <p>${siteData.address}</p>
        <p>Phone: <a href="tel:${siteData.phone}">${siteData.phone}</a></p>
      </div>
      <div>
        <h4>Hours</h4>
        <p>${siteData.hours}</p>
      </div>
      <div>
        <h4>Service Areas</h4>
        <p>${siteData.areas}</p>
      </div>
      <div>
        <h4>Links</h4>
        <p><a href="privacy.html">Privacy</a></p>
        <p><a href="contact.html">Contact</a></p>
      </div>
    </div>
  </footer>
`;

const setActiveNav = (activeId = "home") => {
  const isIndex = (window.location.pathname.split("/").pop() || "index.html") === "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.remove("active");
    if (isIndex && link.getAttribute("data-nav") === activeId) {
      link.classList.add("active");
    }
  });
};

const initScrollSpy = () => {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));

  const hash = window.location.hash.replace("#", "");
  if (hash) setActiveNav(hash);

  window.addEventListener("hashchange", () => {
    const current = window.location.hash.replace("#", "") || "home";
    setActiveNav(current);
  });
};

const injectLayout = () => {
  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.innerHTML = buildHeader();
  if (footerSlot) footerSlot.innerHTML = buildFooter();
};

const initBackToTop = () => {
  const btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = "↑";
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};

const initMobileBar = () => {
  const bar = document.createElement("div");
  bar.className = "mobile-action-bar";
  bar.innerHTML = `
    <a href="tel:${siteData.phone}">Call</a>
    <a href="https://wa.me/${siteData.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="#quote" class="primary" data-quote>Quote</a>
  `;
  document.body.appendChild(bar);

  bar.querySelector("[data-quote]").addEventListener("click", (event) => {
    const form = document.getElementById("quote-form");
    if (!form) {
      event.preventDefault();
      window.location.href = "contact.html#quote";
    }
  });
};

const initFaq = () => {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });
};

const initReveal = () => {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  elements.forEach((el) => observer.observe(el));
};

const initToast = () => {
  if (document.querySelector(".toast-container")) return;
  const container = document.createElement("div");
  container.className = "toast-container";
  document.body.appendChild(container);
  window.showToast = (message) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  };
};

const initForm = () => {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const phoneInput = form.querySelector("[name='phone']");

  const validatePhone = (value) => {
    const cleaned = value.replace(/[\s-]/g, "");
    return /^(\+27|0)\d{9}$/.test(cleaned);
  };

  const setError = (field, message) => {
    const group = field.closest(".input-group") || field.parentElement;
    const error = group ? group.querySelector(".form-error") : null;
    if (error) error.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));

    form.querySelectorAll("[data-required]").forEach((field) => {
      if (!field.value.trim()) {
        setError(field, "This field is required.");
        valid = false;
      }
    });

    if (!validatePhone(phoneInput.value)) {
      setError(phoneInput, "Enter a valid South African phone number.");
      valid = false;
    }

    const privacy = form.querySelector("[name='privacy']");
    if (!privacy.checked) {
      setError(privacy, "You must agree before submitting.");
      valid = false;
    }

    if (!valid) return;

    const payload = {
      name: form.querySelector("[name='fullName']").value.trim(),
      phone: phoneInput.value.trim(),
      email: form.querySelector("[name='email']").value.trim(),
      service: form.querySelector("[name='service']").value,
      urgency: form.querySelector("[name='urgency']").value,
      area: form.querySelector("[name='area']").value.trim(),
      message: form.querySelector("[name='message']").value.trim(),
    };

    console.log("Quote Request", payload);
    window.showToast("Thanks! We’ll contact you shortly.");
    form.reset();
  });
};

const initQuoteButtons = () => {
  document.querySelectorAll("[data-quote-btn]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        event.preventDefault();
        contactSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
      event.preventDefault();
      window.location.href = "index.html#contact";
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  injectLayout();
  setActiveNav();
  initScrollSpy();
  initBackToTop();
  initMobileBar();
  initFaq();
  initReveal();
  initToast();
  initForm();
  initQuoteButtons();
});
