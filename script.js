const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
const displayLanguage = document.querySelector(".language-select");

displayLanguage.value = localStorage.getItem("heimly-display-language") || "English";
displayLanguage.addEventListener("change", () => {
  localStorage.setItem("heimly-display-language", displayLanguage.value);
});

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

const categoryGrid = document.querySelector("#service-grid");
const categoryToggle = document.querySelector(".show-categories");
const allCategoryCards = [...categoryGrid.querySelectorAll(".service-card")];
let categoriesExpanded = false;

function visibleCategoryHeight(count) {
  const gridTop = categoryGrid.getBoundingClientRect().top;
  const lastVisibleCard = allCategoryCards[count - 1];
  return lastVisibleCard.getBoundingClientRect().bottom - gridTop;
}

function updateCategoryDisclosure() {
  categoryGrid.classList.toggle("collapsed", !categoriesExpanded);
  allCategoryCards.forEach((card, index) => {
    const collapsed = !categoriesExpanded && index >= 4;
    card.inert = collapsed;
    if (collapsed) card.setAttribute("aria-hidden", "true");
    else card.removeAttribute("aria-hidden");
  });
  categoryToggle.setAttribute("aria-expanded", String(categoriesExpanded));
  categoryToggle.querySelector(".show-categories-label").textContent =
    categoriesExpanded ? "Show fewer categories" : "See all 12 categories";
  categoryGrid.style.maxHeight = `${categoriesExpanded ? categoryGrid.scrollHeight : visibleCategoryHeight(4)}px`;
}

categoryToggle.addEventListener("click", () => {
  categoriesExpanded = !categoriesExpanded;
  updateCategoryDisclosure();
});

window.addEventListener("resize", () => {
  categoryGrid.style.maxHeight = `${categoriesExpanded ? categoryGrid.scrollHeight : visibleCategoryHeight(4)}px`;
});
updateCategoryDisclosure();

document.querySelectorAll(".pro-footer button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".pro-card");
    alert(`${card.dataset.name}'s profile would open here.`);
  });
});
