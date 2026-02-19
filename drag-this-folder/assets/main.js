const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("search");
const emptyState = document.getElementById("emptyState");

let allGames = [];

function renderGames(games) {
  gamesGrid.innerHTML = "";

  if (!games.length) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  for (const game of games) {
    const card = document.createElement("a");
    card.className = "game-card";
    const params = new URLSearchParams();
    params.set("id", game.id);
    params.set("name", game.name);
    params.set("src", game.embedUrl || game.proxyUrl || game.url || "");
    card.href = `game.html?${params.toString()}`;

    const thumb = document.createElement("img");
    thumb.className = "game-thumb";
    thumb.src = game.thumbnail;
    thumb.alt = `${game.name} thumbnail`;
    thumb.loading = "lazy";

    const title = document.createElement("h2");
    title.className = "game-title";
    title.textContent = game.name;

    card.append(thumb, title);
    gamesGrid.appendChild(card);
  }
}

function filterGames(query) {
  const term = query.trim().toLowerCase();
  if (!term) {
    renderGames(allGames);
    return;
  }

  const filtered = allGames.filter((game) => game.name.toLowerCase().includes(term));
  renderGames(filtered);
}

async function loadGames() {
  try {
    const response = await fetch("games.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    allGames = await response.json();
    renderGames(allGames);
  } catch (error) {
    emptyState.hidden = false;
    emptyState.textContent = "Failed to load games.json";
    console.error(error);
  }
}

searchInput.addEventListener("input", (event) => {
  filterGames(event.target.value);
});

loadGames();
