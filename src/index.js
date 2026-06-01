import "./css/index.scss";
import { addCard, addDeck, API_ORIGIN, searchDecks } from "./deck-client.js";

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

const addCardForm = document.querySelector("#add-card-form");
const addCardFeedback = document.querySelector("#add-card-feedback");
const addDeckForm = document.querySelector("#add-deck-form");
const addDeckFeedback = document.querySelector("#add-deck-feedback");

addCardForm.addEventListener("submit", async e => {
  e.preventDefault();
  addCardFeedback.textContent = "";
  addCardFeedback.className = "mt-3";

  const card = {
    name: addCardForm.elements.name.value,
    attack: Number(addCardForm.elements.attack.value),
    defense: Number(addCardForm.elements.defense.value),
    level: Number(addCardForm.elements.level.value),
    attribute: addCardForm.elements.attribute.value,
    cardType: addCardForm.elements.cardType.value,
    artist: addCardForm.elements.artist.value,
    imageUrl: addCardForm.elements.imageUrl.value,
  };

  try {
    const addedCard = await addCard(card);
    addCardFeedback.textContent = `Card "${addedCard.name}" was added successfully (id ${addedCard.id}).`;
    addCardFeedback.classList.add("alert", "alert-success-custom", "p-3");
    addCardForm.reset();
  } catch (error) {
    addCardFeedback.textContent = error.message;
    addCardFeedback.classList.add("alert", "alert-danger-custom", "p-3");
  }
});

addDeckForm.addEventListener("submit", async e => {
  e.preventDefault();
  addDeckFeedback.textContent = "";
  addDeckFeedback.className = "mt-3";

  const name = addDeckForm.elements.name.value;
  const archetype = addDeckForm.elements.archetype.value;
  const duelistId = addDeckForm.elements.duelistId.value;

  try {
    const addedDeck = await addDeck(name, archetype, duelistId);
    addDeckFeedback.textContent = `Deck "${addedDeck.name}" was added successfully (id ${addedDeck.id}).`;
    addDeckFeedback.classList.add("alert", "alert-success-custom", "p-3");
    addDeckForm.reset();
  } catch (error) {
    addDeckFeedback.textContent = error.message;
    addDeckFeedback.classList.add("alert", "alert-danger-custom", "p-3");
  }
});
