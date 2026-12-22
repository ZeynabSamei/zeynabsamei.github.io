"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector("#main-nav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
      }
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) {
        closeMenu();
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

    searchInput.addEventListener("input", function () {
      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      publications.forEach(function (publication) {
        const searchableText = publication.textContent.toLowerCase();
        const matches = searchableText.includes(query);

        publication.hidden = !matches;

        if (matches) {
          visibleCount += 1;
        }
      });

      if (noPublications) {
        noPublications.hidden = visibleCount !== 0;
      }
    });
  }

  // Automatically update the footer year
  const yearElement = document.querySelector("#current-year");

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
});
