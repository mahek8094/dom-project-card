const projects = [
  {
    id: 1,
    title: "DevVault Snippet Manager",
    category: "Full Stack",
    description: "Web application for organizing and searching reusable code snippets and bookmarks.",
    stars: 128
  },
  {
    id: 2,
    title: "Car Price Predictor",
    category: "Machine Learning",
    description: "Regression-based model that estimates used car prices from vehicle features.",
    stars: 94
  },
  {
    id: 3,
    title: "MediAssist Helper",
    category: "Generative AI",
    description: "Conversational AI assistant providing structured responses to general health queries.",
    stars: 176
  },
  {
    id: 4,
    title: "Smart Grocery Storefront",
    category: "Web UI",
    description: "Responsive online grocery interface with clean product cards and grid layout.",
    stars: 73
  }
];

function renderProjects(containerId, projectsList) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "";

  projectsList.forEach((project) => {
    const card = document.createElement("div");
    card.classList.add("project-card");

    const categoryEl = document.createElement("span");
    categoryEl.classList.add("project-category");
    categoryEl.textContent = project.category;

    const titleEl = document.createElement("h3");
    titleEl.classList.add("project-title");
    titleEl.textContent = project.title;

    const descriptionEl = document.createElement("p");
    descriptionEl.classList.add("project-description");
    descriptionEl.textContent = project.description;

    const starsEl = document.createElement("span");
    starsEl.classList.add("project-stars");
    starsEl.textContent = `★ ${project.stars}`;

    card.append(categoryEl, titleEl, descriptionEl, starsEl);
    container.append(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("project-container", projects);
});