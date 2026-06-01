export const API_ORIGIN = "http://localhost:8080";
const API_URL = `${API_ORIGIN}/api/decks`;
const CARD_API_URL = `${API_ORIGIN}/api/cards`;

export async function searchDecks(query) {
  const response = await fetch(`${API_URL}?query=${encodeURIComponent(query)}`, {
    headers: {
      "Accept": "application/json",
    },
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail ?? "Search failed");
  }
  return await response.json();
}

export async function addDeck(name, archetype, duelistId) {
  let response;
  try {
    response = await fetch(`${API_URL}/client`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ name, archetype, duelistId: Number(duelistId) }),
    });
  } catch {
    throw new Error("Failed to fetch — is the backend running on http://localhost:8080?");
  }
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail ?? "Could not add deck");
  }
  return await response.json();
}

export async function addCard(card) {
  let response;
  try {
    response = await fetch(`${CARD_API_URL}/client`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(card),
    });
  } catch {
    throw new Error("Failed to fetch — is the backend running on http://localhost:8080?");
  }
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail ?? "Could not add card");
  }
  return await response.json();
}
