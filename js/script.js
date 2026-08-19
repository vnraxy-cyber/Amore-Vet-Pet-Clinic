const toggle = document.querySelector(".mobile-toggle");
const nav = document.querySelector(".navlinks");

if (toggle && nav) {
  toggle.setAttribute("aria-expanded", "false");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const button = form.querySelector("button[type=submit]");
    if (!button) return;

    const oldText = button.textContent;
    button.textContent = "Pesan Terkirim ✓";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = oldText;
      button.disabled = false;
    }, 1800);
  });
});
