// Runs in <head> so the saved theme applies before the page is drawn
const root = document.documentElement;

try {
  root.dataset.theme = localStorage.getItem("theme") || "bubblegum";
} catch {
  root.dataset.theme = "bubblegum";
}

document.addEventListener("DOMContentLoaded", () => {
  const picker = document.querySelector(".themes");
  const togglePicker = () => picker.classList.toggle("visible", window.scrollY > 40);
  window.addEventListener("scroll", togglePicker, { passive: true });
  togglePicker();

  if (!document.querySelector(`input[value="${root.dataset.theme}"]`)) {
    root.dataset.theme = "bubblegum";
  }

  document.querySelectorAll('input[name="theme"]').forEach((radio) => {
    radio.checked = radio.value === root.dataset.theme;

    radio.addEventListener("change", () => {
      root.dataset.theme = radio.value;
      try {
        localStorage.setItem("theme", radio.value);
      } catch {
      }
    });
  });
});
