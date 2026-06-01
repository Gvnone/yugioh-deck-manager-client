import "./css/index.scss";
import { addDeck, API_ORIGIN, searchDecks } from "./deck-client.js";

const searchSection = document.querySelector("#search-section");
const addSection = document.querySelector("#add-section");
const navSearch = document.querySelector("#nav-search");
const navAdd = document.querySelector("#nav-add");

function showSection(section) {
  const isSearch = section === "search";
  searchSection.hidden = !isSearch;
  addSection.hidden = isSearch;
  searchSection.style.display = isSearch ? "block" : "none";
  addSection.style.display = isSearch ? "none" : "block";
  navSearch.classList.toggle("active", isSearch);
  navAdd.classList.toggle("active", !isSearch);
}

navSearch.addEventListener("click", e => {
  e.preventDefault();
  showSection("search");
});

navAdd.addEventListener("click", e => {
  e.preventDefault();
  showSection("add");
});

const searchFeedback = document.querySelector("#search-feedback");
const searchResultsTable = document.querySelector("#search-results-table");
const searchResultsBody = document.querySelector("#search-results-body");

document.querySelector("#search-decks-form").addEventListener("submit", async e => {
  e.preventDefault();
  const query = document.querySelector("#search-query").value.trim();
  searchFeedback.textContent = "";
  searchResultsBody.replaceChildren();
  searchResultsTable.classList.add("d-none");

  try {
    const decks = await searchDecks(query);
    if (decks.length === 0) {
      searchFeedback.textContent = "No decks were found.";
      return;
    }

    for (const deck of decks) {
      const row = document.createElement("tr");
      const duelistImage = deck.duelistImageUrl
        ? `${API_ORIGIN}${deck.duelistImageUrl}`
        : `${API_ORIGIN}/image/404.jpg`;
      row.innerHTML = `
        <td>#${deck.id}</td>
        <td>${deck.name}</td>
        <td><span class="badge rounded-pill text-bg-primary">${deck.archetype}</span></td>
        <td>
          <span class="duelist-link">
            <img src="${duelistImage}" alt="${deck.duelistName}" class="duelist-avatar rounded-circle"
                 onerror="this.onerror=null;this.src='${API_ORIGIN}/image/404.jpg'">
            <span>${deck.duelistName}</span>
          </span>
        </td>
      `;
      searchResultsBody.append(row);
    }
    searchResultsTable.classList.remove("d-none");
  } catch (error) {
    searchFeedback.textContent = error.message;
  }
});

const addForm = document.querySelector("#add-deck-form");
const addFeedback = document.querySelector("#add-feedback");

addForm.addEventListener("submit", async e => {
  e.preventDefault();
  addFeedback.textContent = "";
  addFeedback.className = "mt-3";

  const name = addForm.elements.name.value;
  const archetype = addForm.elements.archetype.value;
  const duelistId = addForm.elements.duelistId.value;

  try {
    const deck = await addDeck(name, archetype, duelistId);
    addFeedback.textContent = `Deck "${deck.name}" was added successfully (id ${deck.id}).`;
    addFeedback.classList.add("alert", "alert-success-custom", "p-3");
    addForm.reset();
  } catch (error) {
    addFeedback.textContent = error.message;
    addFeedback.classList.add("alert", "alert-danger-custom", "p-3");
  }
});
