
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector("#main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));

      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
      }
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }

        menuToggle.focus();
      }
    });
  }

  // Publication search
  const searchInput = document.querySelector("#publication-search");
  const publicationList = document.querySelector("#publication-list");
  const noPublications = document.querySelector("#no-publications");

  if (searchInput && publicationList) {
    const publications = Array.from(
      publicationList.querySelectorAll(".publication-item")
    );

    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      publications.forEach((publication) => {
        const searchableText = (
          publication.innerText + " " +
          (publication.dataset.search || "")
        ).toLowerCase();

        const matches = searchableText.includes(query);
        publication.hidden = !matches;

        if (matches) visibleCount += 1;
      });

      if (noPublications) {
        noPublications.hidden = visibleCount !== 0;
      }
    });
  }

  // Current year in the footer
  const yearElement = document.querySelector("#current-year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
});
