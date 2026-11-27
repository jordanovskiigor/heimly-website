const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.querySelector(".material-symbols-outlined").textContent = isOpen ? "close" : "menu";
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const cards = [...document.querySelectorAll(".pro-card")];
const noResults = document.querySelector("#no-results");
const serviceSearch = document.querySelector("#service-search");
const citySelect = document.querySelector("#city-select");
const currentCity = document.querySelector("#current-city");

function filterProfessionals(language = "all", search = "") {
  const term = search.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const languages = card.dataset.languages || "";
    const content = `${card.dataset.name} ${card.dataset.service} ${card.textContent}`.toLowerCase();
    const languageMatches = language === "all" || languages.toLowerCase().includes(language.toLowerCase());
    const searchMatches = !term || content.includes(term);
    const visible = languageMatches && searchMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
}

document.querySelectorAll(".language-filters button[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".language-filters button[data-language]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    filterProfessionals(button.dataset.language, serviceSearch.value);
  });
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const activeLanguage = document.querySelector(".language-filters button.active");
  currentCity.textContent = citySelect.value;
  filterProfessionals(activeLanguage?.dataset.language || "all", serviceSearch.value);
  document.querySelector("#professionals").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    serviceSearch.value = card.dataset.service;
  });
});

document.querySelectorAll(".pro-footer button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".pro-card");
    alert(`${card.dataset.name}'s profile would open here.`);
  });
});
