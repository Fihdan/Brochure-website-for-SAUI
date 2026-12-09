// Плавная прокрутка + подсветка активного пункта меню
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = [...navLinks].map((l) => document.querySelector(l.getAttribute("href")));

  // Плавная прокрутка (доп. защита для старых браузеров; CSS scroll-behavior тоже включён)
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        closeMenu();
      }
    });
  });

  // Подсветка активного раздела при скролле
  const highlight = () => {
    const pos = window.scrollY + 120;
    let current = sections[0];
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= pos) current = sec;
    });
    navLinks.forEach((l) => {
      l.classList.toggle("active", current && l.getAttribute("href") === "#" + current.id);
    });
  };
  window.addEventListener("scroll", highlight, { passive: true });
  highlight();

  // Мобильное меню (бургер)
  const burger = document.getElementById("burger");
  const navList = document.getElementById("navList");
  function closeMenu() {
    burger.classList.remove("open");
    navList.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });

  // Форма обратной связи с валидацией email
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  const showError = (fieldId, msg) => {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + "Error");
    field.closest(".form-field").classList.toggle("invalid", !!msg);
    errorEl.textContent = msg || "";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    let valid = true;

    if (name.length < 2) {
      showError("name", "Введите имя (минимум 2 символа)");
      valid = false;
    } else showError("name", "");

    // Валидация email: обязательно наличие "@" и домен после неё
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("email", "Введите корректный email (обязателен символ @ и домен)");
      valid = false;
    } else showError("email", "");

    if (message.length < 5) {
      showError("message", "Сообщение слишком короткое");
      valid = false;
    } else showError("message", "");

    if (valid) {
      status.textContent = "Спасибо, " + name + "! Сообщение отправлено. Я отвечу вам на " + email + ".";
      status.classList.add("ok");
      form.reset();
    } else {
      status.textContent = "Пожалуйста, исправьте ошибки в форме.";
      status.classList.remove("ok");
    }
  });
});
