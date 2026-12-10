/**
 * Stella Ray Chi — Portfolio Interactive Script
 * Pure Vanilla JavaScript (independent asset)
 */

(function () {
  "use strict";

  const PRIMARY_PHONE = "0257668700";
  const SECONDARY_PHONE = "0204807190";
  const EMAIL_ADDRESS = "Raystellar4@gmail.com";

  const PROJECT_DETAILS = {
    makola: {
      title: "Makola Market Online",
      category: "E-Commerce Platform & UI/UX • Accra, Ghana",
      stack: ["Next.js", "UI/UX Design", "Node.js", "Paystack"],
      summary:
        "Designed the full mobile-first UI/UX system and built a high-throughput multi-vendor storefront tailored for Accra merchants, featuring instant MTN/Telecel Mobile Money checkout and vendor analytics.",
      metrics: "2.1x faster mobile checkout • 99.95% uptime • 140+ active vendors"
    },
    voltpay: {
      title: "VoltPay Brand & Ledger UI",
      category: "Brand Graphics & UI/UX Dashboard",
      stack: ["Figma", "Graphics Design", "React", "TypeScript"],
      summary:
        "Crafted the complete visual identity, campaign graphics, and role-based financial reconciliation dashboard with automated invoice tracking and real-time settlement charts.",
      metrics: "Sub-350ms dashboard queries • 45+ SME finance teams onboarded"
    },
    osuhub: {
      title: "Osu Creative Hub",
      category: "Web App, UI/UX & Event Graphics",
      stack: ["JavaScript", "UI Design", "Brand Graphics", "REST API"],
      summary:
        "Designed event poster campaigns and engineered an interactive studio reservation platform for photographers and creators in Osu, Accra, with live calendar availability.",
      metrics: "98 Lighthouse Performance • 3x increase in online bookings"
    }
  };

  // Year stamp in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme Toggle (Light Cream <-> High-Contrast Dark)
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("stella-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("theme-dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("theme-dark");
      localStorage.setItem("stella-theme", isDark ? "dark" : "light");
    });
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });
    navItems.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // Interactive Services Accordion & "View All Services" Toggle
  const serviceCards = document.querySelectorAll(".service-card");
  const toggleAllServicesBtn = document.getElementById("toggleAllServicesBtn");
  let allExpanded = false;

  const setServiceState = (card, expand) => {
    const trigger = card.querySelector(".service-trigger");
    const panel = card.querySelector(".service-details");
    card.classList.toggle("is-active", expand);
    if (trigger) trigger.setAttribute("aria-expanded", String(expand));
    if (panel) panel.hidden = !expand;
  };

  serviceCards.forEach((card) => {
    const trigger = card.querySelector(".service-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const currentlyActive = card.classList.contains("is-active");
      if (!allExpanded) {
        serviceCards.forEach((other) => setServiceState(other, false));
      }
      setServiceState(card, !currentlyActive);
    });
  });

  if (toggleAllServicesBtn) {
    const labelEl = toggleAllServicesBtn.querySelector(".pill-action-label");
    toggleAllServicesBtn.addEventListener("click", () => {
      allExpanded = !allExpanded;
      if (allExpanded) {
        serviceCards.forEach((card) => setServiceState(card, true));
        if (labelEl) labelEl.textContent = "Collapse Services";
      } else {
        serviceCards.forEach((card) => {
          setServiceState(card, card.dataset.serviceId === "02");
        });
        if (labelEl) labelEl.textContent = "View All Services";
      }
    });
  }

  // Project Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Copy Contact Info Helper
  const copyText = async (buttonEl, value) => {
    const label = buttonEl.querySelector(".copy-label") || buttonEl;
    const original = label.textContent;
    try {
      await navigator.clipboard.writeText(value);
      label.textContent = `Copied ${value}!`;
    } catch {
      label.textContent = value;
    }
    setTimeout(() => {
      label.textContent = original;
    }, 2000);
  };

  document.querySelectorAll(".copy-phone-btn").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn, btn.dataset.copy || PRIMARY_PHONE));
  });

  // Modal System (Hire Me / Let's Talk & Project Case Studies)
  const modal = document.getElementById("appModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const openModal = (renderFn) => {
    if (!modal || !modalBody) return;
    modalBody.replaceChildren();
    renderFn(modalBody);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  const renderContactModal = (container) => {
    const title = document.createElement("h2");
    title.className = "modal-title";
    title.id = "modalTitle";
    title.textContent = "Work with Stella Ray Chi";

    const subtitle = document.createElement("p");
    subtitle.className = "modal-subtitle";
    subtitle.textContent =
      "Web Developer, Graphics & UI/UX Designer based in Accra, Ghana. Reach out directly by phone, email, or send a quick project brief below.";

    const contactCard = document.createElement("div");
    contactCard.className = "modal-contact-card";

    const infoWrap = document.createElement("div");
    const infoLabel = document.createElement("div");
    infoLabel.style.fontSize = "0.75rem";
    infoLabel.style.color = "#bcb5aa";
    infoLabel.textContent = "Direct Contacts & Email (Accra, Ghana)";

    const phoneLine = document.createElement("div");
    phoneLine.style.marginTop = "0.2rem";
    const strongPhones = document.createElement("strong");
    strongPhones.textContent = `${PRIMARY_PHONE} / ${SECONDARY_PHONE}`;
    phoneLine.appendChild(strongPhones);

    const emailLine = document.createElement("div");
    emailLine.style.fontSize = "0.86rem";
    emailLine.style.marginTop = "0.2rem";
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${EMAIL_ADDRESS}`;
    emailLink.textContent = EMAIL_ADDRESS;
    emailLink.style.color = "#ffffff";
    emailLink.style.textDecoration = "underline";
    emailLine.appendChild(emailLink);

    infoWrap.append(infoLabel, phoneLine, emailLine);

    const cardActions = document.createElement("div");
    cardActions.style.display = "flex";
    cardActions.style.flexWrap = "wrap";
    cardActions.style.gap = "0.45rem";

    const callLink = document.createElement("a");
    callLink.href = `tel:${PRIMARY_PHONE}`;
    callLink.className = "modal-btn-primary";
    callLink.textContent = "Call Now";

    const mailBtn = document.createElement("a");
    mailBtn.href = `mailto:${EMAIL_ADDRESS}`;
    mailBtn.className = "modal-btn-secondary";
    mailBtn.textContent = "Email";

    cardActions.append(callLink, mailBtn);
    contactCard.append(infoWrap, cardActions);

    const form = document.createElement("form");
    form.className = "contact-form";
    form.style.padding = "1.1rem";
    form.innerHTML = `
      <label>
        <span>Your Name</span>
        <input type="text" name="name" placeholder="Enter your name" required />
      </label>
      <label>
        <span>Phone or Email</span>
        <input type="text" name="contact" placeholder="025... or email@domain.com" required />
      </label>
      <label>
        <span>Project Details</span>
        <textarea name="message" rows="3" placeholder="Website, UI/UX design, or graphic design scope..." required></textarea>
      </label>
      <button type="submit" class="btn-submit-form">Send Inquiry →</button>
      <p class="form-status" aria-live="polite"></p>
    `;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      const nameVal = form.elements.name.value.trim();
      if (status) {
        status.textContent = `Thanks ${nameVal}! Reach Stella directly at ${EMAIL_ADDRESS} or call ${PRIMARY_PHONE} / ${SECONDARY_PHONE}.`;
      }
      form.reset();
    });

    container.append(title, subtitle, contactCard, form);
  };

  document.querySelectorAll(".open-contact-modal").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(renderContactModal));
  });

  // Project Case Study Modal
  document.querySelectorAll(".project-inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.project;
      const data = PROJECT_DETAILS[key];
      if (!data) return;

      openModal((container) => {
        const badge = document.createElement("span");
        badge.className = "blog-date";
        badge.textContent = data.category;

        const title = document.createElement("h2");
        title.className = "modal-title";
        title.id = "modalTitle";
        title.textContent = data.title;

        const summary = document.createElement("p");
        summary.className = "modal-subtitle";
        summary.textContent = data.summary;

        const metrics = document.createElement("div");
        metrics.className = "modal-contact-card";
        metrics.textContent = data.metrics;

        const stackRow = document.createElement("div");
        stackRow.style.display = "flex";
        stackRow.style.flexWrap = "wrap";
        stackRow.style.gap = "0.45rem";
        data.stack.forEach((tech) => {
          const pill = document.createElement("span");
          pill.className = "skill-pill pill-light";
          pill.textContent = tech;
          stackRow.appendChild(pill);
        });

        const actions = document.createElement("div");
        actions.className = "modal-actions-row";

        const hireBtn = document.createElement("button");
        hireBtn.type = "button";
        hireBtn.className = "modal-btn-primary";
        hireBtn.textContent = "Request Similar Build";
        hireBtn.addEventListener("click", () => openModal(renderContactModal));

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "modal-btn-secondary";
        closeBtn.textContent = "Close";
        closeBtn.addEventListener("click", closeModal);

        actions.append(hireBtn, closeBtn);
        container.append(badge, title, summary, metrics, stackRow, actions);
      });
    });
  });

  // Download CV Action (generates a real downloadable CV text file)
  const downloadCvBtn = document.getElementById("downloadCvBtn");
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", () => {
      const cvText = [
        "STELLA RAY CHI",
        "Web Developer | Graphics Designer | UI/UX Designer",
        "Location: Accra, Ghana",
        `Contacts: ${PRIMARY_PHONE} / ${SECONDARY_PHONE}`,
        `Email: ${EMAIL_ADDRESS}`,
        "==================================================",
        "",
        "SUMMARY",
        "Award-winning web developer, graphics designer, and UI/UX designer based in Accra, Ghana,",
        "with 350+ client reviews (4.9/5). Focused on combining cohesive brand graphics, intuitive",
        "user interfaces, and high-performance full-stack web engineering.",
        "",
        "CORE SKILLS",
        "- Web Development: HTML5, Modern CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Node.js",
        "- UI/UX Design: User Flows, Wireframing, Interactive Prototyping, Figma Design Systems",
        "- Graphics Design: Brand Identity, Logos, Social Media Campaigns, Flyers & Marketing Collateral",
        "- Commerce & Ops: Paystack, Mobile Money integration, Core Web Vitals, Technical SEO",
        "",
        "SELECTED PROJECTS",
        "- Makola Market Online: Multi-vendor Ghanaian e-commerce platform & UI/UX system",
        "- VoltPay Brand & Ledger UI: Complete brand graphics, Figma system & React dashboard",
        "- Osu Creative Hub: Studio reservation web app & event visual campaign"
      ].join("\n");

      const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Stella-Ray-Chi-CV.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // Footer Contact Form Submission
  const footerContactForm = document.getElementById("footerContactForm");
  const footerFormStatus = document.getElementById("footerFormStatus");
  if (footerContactForm && footerFormStatus) {
    footerContactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = footerContactForm.elements.name.value.trim();
      footerFormStatus.textContent = `Message received, ${name}! Reach Stella directly via ${EMAIL_ADDRESS} or ${PRIMARY_PHONE} / ${SECONDARY_PHONE}.`;
      footerContactForm.reset();
    });
  }
})();
