/**
 * НЕРВ Landing — Interactions
 * Form: demo mode by default. Set FORM_ENDPOINT for real submissions.
 */

(function () {
  "use strict";

  // ========== CONFIG ==========
  // Replace with your Formspree / webhook / Telegram bot endpoint
  // Example Formspree: "https://formspree.io/f/xxxxxxxx"
  const FORM_ENDPOINT = null; // null = demo mode (shows success without sending)

  const BRAND = {
    name: "НЕРВ",
    slogan: "Новые и злые.",
  };

  // ========== YEAR ==========
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ========== NAV ==========
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("open");
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navToggle.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  // ========== REVEAL ON SCROLL ==========
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }

  // ========== FAQ ACCORDION ==========
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      // close others
      document.querySelectorAll(".faq-item.open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // ========== SERVICE → FORM ==========
  document.querySelectorAll("[data-service-name]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-service-name");
      const select = document.getElementById("service");
      if (select && name) {
        select.value = name;
      }
      document.getElementById("form")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      setTimeout(() => document.getElementById("name")?.focus(), 400);
    });
  });

  // ========== FORM ==========
  const form = document.getElementById("orderForm");
  const submitBtn = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");

  function showError(field, msg) {
    const group = field.closest(".form-group");
    const err = group?.querySelector(".error-msg");
    if (group) group.classList.add("has-error");
    if (err) err.textContent = msg;
  }

  function clearErrors() {
    form?.querySelectorAll(".form-group").forEach((g) => g.classList.remove("has-error"));
    form?.querySelectorAll(".error-msg").forEach((e) => (e.textContent = ""));
  }

  function validate() {
    clearErrors();
    let ok = true;
    const name = form.querySelector("#name");
    const contact = form.querySelector("#contact");
    const task = form.querySelector("#task");
    const honeypot = form.querySelector("#website");

    if (honeypot?.value) return false; // bot

    if (!name?.value.trim()) {
      showError(name, "Укажите имя");
      ok = false;
    }
    if (!contact?.value.trim()) {
      showError(contact, "Укажите контакт");
      ok = false;
    } else if (contact.value.trim().length < 5) {
      showError(contact, "Слишком короткий контакт");
      ok = false;
    }
    if (!task?.value.trim()) {
      showError(task, "Опишите задачу");
      ok = false;
    } else if (task.value.trim().length < 10) {
      showError(task, "Добавьте чуть больше деталей");
      ok = false;
    }
    return ok;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const btnText = submitBtn.querySelector(".btn-text");
    const btnLoading = submitBtn.querySelector(".btn-loading");
    submitBtn.disabled = true;
    if (btnText) btnText.hidden = true;
    if (btnLoading) btnLoading.hidden = false;
    formError.hidden = true;

    const data = {
      name: form.name.value.trim(),
      contact: form.contact.value.trim(),
      service: form.service.value || "Не указано",
      task: form.task.value.trim(),
      deadline: form.deadline.value.trim() || "Не указан",
      _brand: BRAND.name,
    };

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Network error");
      } else {
        // Demo mode: simulate network
        await new Promise((r) => setTimeout(r, 900));
        console.log("[НЕРВ] Demo form submit:", data);
      }

      form.hidden = true;
      formSuccess.hidden = false;
    } catch (err) {
      console.error(err);
      formError.hidden = false;
    } finally {
      submitBtn.disabled = false;
      if (btnText) btnText.hidden = false;
      if (btnLoading) btnLoading.hidden = true;
    }
  }

  if (form) form.addEventListener("submit", handleSubmit);

  // Subtle sticker parallax (desktop only, reduced motion off)
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    const stickers = document.querySelectorAll(".sticker");
    document.addEventListener(
      "mousemove",
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        stickers.forEach((s, i) => {
          const depth = (i + 1) * 4;
          s.style.transform = `rotate(var(--rot, -6deg)) translate(${x * depth}px, ${y * depth}px)`;
        });
      },
      { passive: true }
    );
  }
})();
