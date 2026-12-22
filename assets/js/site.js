document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const search = document.querySelector("#pub-search");
  const list = document.querySelector("#publication-list");
  if (search && list) {
    const items = Array.from(list.querySelectorAll(".publication-item"));
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      items.forEach((item) => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
    });
  }
});