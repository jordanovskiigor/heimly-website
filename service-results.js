const providers = [
  { name: "Murat Kaya", initials: "MK", role: "Home Repair Specialist", city: "Berlin", languages: ["Turkish", "German"], rating: "4.9", reviews: 75, service: "Home Repairs & Handyman Services", color: "avatar-three" },
  { name: "Yusuf Arslan", initials: "YA", role: "Handyman & Furniture Assembler", city: "Munich", languages: ["Hindi", "German"], rating: "4.8", reviews: 62, service: "Home Repairs & Handyman Services", color: "avatar-five" },
  { name: "Ayşe Demir", initials: "AD", role: "Home Cleaner", city: "Berlin", languages: ["Turkish", "German"], rating: "4.9", reviews: 120, service: "Cleaning & Household Tasks", color: "avatar-one" },
  { name: "Mariam Khalil", initials: "MK", role: "Home & Window Cleaner", city: "Cologne", languages: ["Croatian", "German"], rating: "4.8", reviews: 51, service: "Cleaning & Household Tasks", color: "avatar-five" },
  { name: "Lena Kovalenko", initials: "LK", role: "Garden Maintenance Helper", city: "Hamburg", languages: ["Ukrainian", "German", "Russian"], rating: "4.9", reviews: 86, service: "Garden & Outdoor Services", color: "avatar-four" },
  { name: "Dmytro Shevchenko", initials: "DS", role: "Gardener & Snow Removal", city: "Hamburg", languages: ["Croatian", "German"], rating: "4.8", reviews: 44, service: "Garden & Outdoor Services", color: "avatar-four" },
  { name: "Omar Haddad", initials: "OH", role: "Moving Assistant", city: "Frankfurt", languages: ["Hindi", "German"], rating: "4.8", reviews: 64, service: "Moving & Transport Assistance", color: "avatar-five" },
  { name: "Yusuf Arslan", initials: "YA", role: "Furniture Moving Helper", city: "Munich", languages: ["Turkish", "German"], rating: "4.7", reviews: 62, service: "Moving & Transport Assistance", color: "avatar-three" },
  { name: "Nadia Petrenko", initials: "NP", role: "Senior Companion", city: "Munich", languages: ["Ukrainian", "Russian", "German"], rating: "4.9", reviews: 73, service: "Senior Assistance & Everyday Support", color: "avatar-four" },
  { name: "Mariam Khalil", initials: "MK", role: "Everyday Support Assistant", city: "Cologne", languages: ["Croatian", "German"], rating: "4.8", reviews: 51, service: "Senior Assistance & Everyday Support", color: "avatar-five" },
  { name: "Lena Kovalenko", initials: "LK", role: "Dog Walker & Pet Sitter", city: "Hamburg", languages: ["Ukrainian", "German", "Russian"], rating: "4.9", reviews: 86, service: "Pet Services", color: "avatar-four" },
  { name: "Ayşe Demir", initials: "AD", role: "Pet Sitter", city: "Berlin", languages: ["Turkish", "German"], rating: "4.9", reviews: 120, service: "Pet Services", color: "avatar-one" },
  { name: "Kai Fischer", initials: "KF", role: "Home Technology Helper", city: "Berlin", languages: ["German", "English"], rating: "4.8", reviews: 57, service: "Technology & Digital Help", color: "avatar-two" },
  { name: "Omar Haddad", initials: "OH", role: "Computer & Wi-Fi Setup", city: "Frankfurt", languages: ["Hindi", "German"], rating: "4.8", reviews: 64, service: "Technology & Digital Help", color: "avatar-five" },
  { name: "Nadia Petrenko", initials: "NP", role: "Language Tutor", city: "Munich", languages: ["Ukrainian", "Russian", "German"], rating: "4.9", reviews: 73, service: "Tutoring & Learning Support", color: "avatar-four" },
  { name: "Kai Fischer", initials: "KF", role: "Math & Computer Skills Tutor", city: "Berlin", languages: ["German", "English"], rating: "4.8", reviews: 57, service: "Tutoring & Learning Support", color: "avatar-two" },
  { name: "Mariam Khalil", initials: "MK", role: "Personal Errands Assistant", city: "Cologne", languages: ["Croatian", "German"], rating: "4.8", reviews: 51, service: "Errands & Personal Assistance", color: "avatar-five" },
  { name: "Yusuf Arslan", initials: "YA", role: "Shopping & Parcel Pickup", city: "Munich", languages: ["Turkish", "German"], rating: "4.7", reviews: 62, service: "Errands & Personal Assistance", color: "avatar-three" },
  { name: "Murat Kaya", initials: "MK", role: "Furniture Assembly Specialist", city: "Berlin", languages: ["Turkish", "German"], rating: "4.9", reviews: 75, service: "Assembly & Installation", color: "avatar-three" },
  { name: "Dmytro Shevchenko", initials: "DS", role: "Furniture & Curtain Installer", city: "Hamburg", languages: ["Ukrainian", "German"], rating: "4.8", reviews: 44, service: "Assembly & Installation", color: "avatar-four" },
  { name: "Yusuf Arslan", initials: "YA", role: "Painting & DIY Helper", city: "Munich", languages: ["Hindi", "German"], rating: "4.7", reviews: 62, service: "Painting & Home Improvement", color: "avatar-five" },
  { name: "Kai Fischer", initials: "KF", role: "Painter & Home Improver", city: "Berlin", languages: ["German", "English"], rating: "4.8", reviews: 57, service: "Painting & Home Improvement", color: "avatar-two" },
  { name: "Omar Haddad", initials: "OH", role: "Event Setup Assistant", city: "Frankfurt", languages: ["Croatian", "German"], rating: "4.8", reviews: 64, service: "Event & Seasonal Help", color: "avatar-five" },
  { name: "Lena Kovalenko", initials: "LK", role: "Seasonal Garden & Event Helper", city: "Hamburg", languages: ["Ukrainian", "German", "Russian"], rating: "4.9", reviews: 86, service: "Event & Seasonal Help", color: "avatar-four" },
];

const serviceNames = [
  "Home Repairs & Handyman Services",
  "Cleaning & Household Tasks",
  "Garden & Outdoor Services",
  "Moving & Transport Assistance",
  "Senior Assistance & Everyday Support",
  "Pet Services",
  "Technology & Digital Help",
  "Tutoring & Learning Support",
  "Errands & Personal Assistance",
  "Assembly & Installation",
  "Painting & Home Improvement",
  "Event & Seasonal Help",
];
const params = new URLSearchParams(window.location.search);
const requestedService = params.get("service");
const service = serviceNames.find((name) => name.toLowerCase() === requestedService?.toLowerCase()) || serviceNames[0];
const title = document.querySelector("#results-title");
const providerList = document.querySelector("#provider-list");
const resultCount = document.querySelector("#results-count");
const emptyResults = document.querySelector("#empty-results");
const searchInput = document.querySelector("#provider-search");
const cityFilter = document.querySelector("#city-filter");
const languageFilter = document.querySelector("#language-filter");

title.textContent = service;
document.title = `${service} professionals - Heimly`;

const displayLanguage = document.querySelector(".language-select");
displayLanguage.value = localStorage.getItem("heimly-display-language") || "English";
displayLanguage.addEventListener("change", () => {
  localStorage.setItem("heimly-display-language", displayLanguage.value);
});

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

function createProviderCard(provider) {
  const article = document.createElement("article");
  article.className = "provider-card";

  const profile = document.createElement("div");
  profile.className = "provider-profile";
  const avatar = document.createElement("div");
  avatar.className = `avatar ${provider.color}`;
  avatar.textContent = provider.initials;

  const details = document.createElement("div");
  details.className = "provider-details";
  const nameRow = document.createElement("div");
  nameRow.className = "name-row";
  const name = document.createElement("h3");
  name.textContent = provider.name;
  const verified = document.createElement("span");
  verified.className = "verified";
  verified.innerHTML = '<span class="material-symbols-outlined fill">verified</span> Verified';
  nameRow.append(name, verified);

  const role = document.createElement("p");
  role.className = "provider-role";
  role.textContent = `${provider.role} · ${provider.city}`;
  const rating = document.createElement("div");
  rating.className = "rating";
  rating.innerHTML = '<span class="material-symbols-outlined fill">star</span>';
  const score = document.createElement("b");
  score.textContent = provider.rating;
  const reviews = document.createElement("span");
  reviews.textContent = `· ${provider.reviews} reviews`;
  rating.append(score, reviews);
  details.append(nameRow, role, rating);
  profile.append(avatar, details);

  const footer = document.createElement("div");
  footer.className = "provider-card-footer";
  const tags = document.createElement("div");
  tags.className = "tags";
  provider.languages.forEach((language) => {
    const tag = document.createElement("span");
    tag.textContent = language;
    tags.append(tag);
  });
  const contact = document.createElement("button");
  contact.type = "button";
  contact.className = "contact-button";
  contact.textContent = "View profile";
  const arrow = document.createElement("span");
  arrow.className = "material-symbols-outlined";
  arrow.textContent = "arrow_forward";
  contact.append(arrow);
  contact.addEventListener("click", () => {
    window.alert(`${provider.name}'s profile would open here.`);
  });
  footer.append(tags, contact);
  article.append(profile, footer);
  return article;
}

function updateResults() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();
  const city = cityFilter.value;
  const language = languageFilter.value;
  const matchingProviders = providers.filter((provider) => {
    const matchesService = provider.service === service;
    const matchesCity = city === "all" || provider.city === city;
    const matchesLanguage = language === "all" || provider.languages.includes(language);
    const searchable = `${provider.name} ${provider.role} ${provider.city} ${provider.languages.join(" ")}`.toLocaleLowerCase();
    return matchesService && matchesCity && matchesLanguage && (!searchTerm || searchable.includes(searchTerm));
  });

  providerList.replaceChildren(...matchingProviders.map(createProviderCard));
  resultCount.textContent = `${matchingProviders.length} ${matchingProviders.length === 1 ? "professional" : "professionals"}`;
  emptyResults.hidden = matchingProviders.length !== 0;
  providerList.hidden = matchingProviders.length === 0;
}

document.querySelector("#filters-form").addEventListener("submit", (event) => event.preventDefault());
searchInput.addEventListener("input", updateResults);
cityFilter.addEventListener("change", updateResults);
languageFilter.addEventListener("change", updateResults);
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  cityFilter.value = "all";
  languageFilter.value = "all";
  updateResults();
});

updateResults();
