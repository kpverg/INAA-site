(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Contact form (client-side demo)
  const form = document.getElementById("contactForm");
  const status = document.querySelector(".form-status");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      status &&
        (status.textContent = `Ευχαριστούμε, ${name}! Θα επικοινωνήσουμε σύντομα.`);
      form.reset();
    });
  }
})();
