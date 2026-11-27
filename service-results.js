const providers = [
  { name: "Ayşe Demir", initials: "AD", role: "Tax Consultant", city: "Berlin", languages: ["Turkish", "German"], rating: "4.9", reviews: 120, service: "Taxes & Finance", color: "avatar-one" },
  { name: "Lena Kovalenko", initials: "LK", role: "Tax Advisor", city: "Hamburg", languages: ["Ukrainian", "German", "Russian"], rating: "4.9", reviews: 86, service: "Taxes & Finance", color: "avatar-four" },
  { name: "Omar Haddad", initials: "OH", role: "Bookkeeper", city: "Frankfurt", languages: ["Arabic", "German"], rating: "4.8", reviews: 64, service: "Taxes & Finance", color: "avatar-five" },
  { name: "Serkan Yılmaz", initials: "SY", role: "Immigration Lawyer", city: "Berlin", languages: ["Turkish", "German"], rating: "4.8", reviews: 98, service: "Lawyers", color: "avatar-two" },
  { name: "Nadia Petrenko", initials: "NP", role: "Family Lawyer", city: "Munich", languages: ["Ukrainian", "Russian", "German"], rating: "4.9", reviews: 73, service: "Lawyers", color: "avatar-four" },
  { name: "Mariam Khalil", initials: "MK", role: "Employment Lawyer", city: "Cologne", languages: ["Arabic", "German"], rating: "4.7", reviews: 51, service: "Lawyers", color: "avatar-five" },
  { name: "Murat Kaya", initials: "MK", role: "Master Electrician", city: "Berlin", languages: ["Turkish", "German"], rating: "4.8", reviews: 75, service: "Handymen", color: "avatar-three" },
  { name: "Dmytro Shevchenko", initials: "DS", role: "Plumber", city: "Hamburg", languages: ["Ukrainian", "German"], rating: "4.9", reviews: 44, service: "Handymen", color: "avatar-four" },
  { name: "Yusuf Arslan", initials: "YA", role: "Home Repair Specialist", city: "Munich", languages: ["Turkish", "German"], rating: "4.7", reviews: 62, service: "Handymen", color: "avatar-five" },
  { name: "Serkan Yılmaz", initials: "SY", role: "Immigration Lawyer", city: "Berlin", languages: ["Turkish", "German"], rating: "4.8", reviews: 98, service: "Immigration", color: "avatar-two" },
  { name: "Lena Kovalenko", initials: "LK", role: "Residence Permit Advisor", city: "Hamburg", languages: ["Ukrainian", "German", "Russian"], rating: "4.9", reviews: 86, service: "Immigration", color: "avatar-four" },
  { name: "Omar Haddad", initials: "OH", role: "Visa Consultant", city: "Frankfurt", languages: ["Arabic", "German"], rating: "4.8", reviews: 64, service: "Immigration", color: "avatar-five" },
];

const serviceNames = ["Taxes & Finance", "Lawyers", "Handymen", "Immigration"];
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
