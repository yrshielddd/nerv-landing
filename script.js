(() => {
  "use strict";

  // Подключить реальную отправку перед публикацией:
  // 1) укажите endpoint сервиса форм (например, Formspree) в FORM_ENDPOINT;
  // 2) либо подключите безопасный backend. Не помещайте секретные ключи в этот файл.
  const FORM_ENDPOINT = "";

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section, .service-row, .principles article, .step-grid article").forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  document.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
      const select = document.getElementById("service-select");
      if (select) select.value = button.dataset.service;
      document.getElementById("request").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  const form = document.getElementById("request-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (form.elements.website.value) return;

      if (!FORM_ENDPOINT) {
        status.textContent = "Форма пока не подключена: заявка не отправлена. Перед публикацией добавьте endpoint в script.js.";
        status.classList.add("is-warning");
        return;
      }

      const button = form.querySelector('button[type="submit"]');
      const original = button.innerHTML;
      button.disabled = true;
      button.innerHTML = "ОТПРАВЛЯЕМ…";
      status.textContent = "";
      status.classList.remove("is-warning", "is-success");

      try {
        const payload = Object.fromEntries(new FormData(form).entries());
        delete payload.website;
        delete payload.consent;
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("Request failed");
        form.reset();
        status.textContent = "Заявка отправлена. Спасибо! Мы свяжемся с тобой.";
        status.classList.add("is-success");
      } catch (error) {
        status.textContent = "Не удалось отправить заявку. Попробуй позже или свяжись с нами напрямую.";
        status.classList.add("is-warning");
      } finally {
        button.disabled = false;
        button.innerHTML = original;
      }
    });
  }
})();