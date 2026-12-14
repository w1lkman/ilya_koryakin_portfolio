"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = [...document.querySelectorAll(".primary-nav a")];
const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const yearElement = document.querySelector("#current-year");

// Автоматически обновляем год в подвале.
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// Мобильное навигационное меню.
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Открыть меню" : "Закрыть меню");
    primaryNav.classList.toggle("open", !isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    });
  });
}

// Подсвечиваем пункт меню в зависимости от видимого раздела страницы.
const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

// Форма проверяет обязательные поля и наличие символа @ в адресе email.
// Для отправки используется mailto: — отдельный сервер для этой учебной версии не нужен.
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    formMessage.classList.remove("error", "success");

    if (!name || !email || !message) {
      formMessage.textContent = "Пожалуйста, заполните все три поля.";
      formMessage.classList.add("error");
      return;
    }

    if (!email.includes("@")) {
      formMessage.textContent = "Проверьте email: адрес должен содержать символ @.";
      formMessage.classList.add("error");
      form.elements.email.focus();
      return;
    }

    const recipient = "your@email.com"; // Замените на свой действующий email.
    const subject = encodeURIComponent(`Сообщение с сайта от ${name}`);
    const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\nСообщение:\n${message}`);
    formMessage.textContent = "Проверка пройдена. Открываю почтовое приложение для отправки письма.";
    formMessage.classList.add("success");
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
