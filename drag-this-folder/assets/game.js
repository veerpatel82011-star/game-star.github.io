const gameTitle = document.getElementById("gameTitle");
const gameFrame = document.getElementById("gameFrame");
const gameError = document.getElementById("gameError");

function getGameQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    id: params.get("id"),
    name: params.get("name"),
    src: params.get("src")
  };
}

function getEmbedSrc(game) {
  return game.embedUrl || game.proxyUrl || game.url || null;
}

function showError(titleText = "Game not found") {
  gameTitle.textContent = titleText;
  gameError.hidden = false;
}

async function loadSelectedGame() {
  const query = getGameQuery();
  if (!query.id && !query.src) {
    showError();
    return;
  }

  let game = null;

  if (query.id) {
    try {
      const response = await fetch("games.json", { cache: "no-store" });
      if (response.ok) {
        const games = await response.json();
        game = games.find((item) => item.id === query.id) || null;
      }
    } catch (error) {
      console.error(error);
    }
  }

  if (!game && query.src) {
    game = {
      name: query.name || "Game",
      url: query.src
    };
  }

  if (!game) {
    showError();
    return;
  }

  const embedSrc = getEmbedSrc(game);
  if (!embedSrc) {
    showError(game.name);
    return;
  }

  gameTitle.textContent = game.name;
  document.title = `${game.name} | Game Hub`;
  gameFrame.src = embedSrc;
}

loadSelectedGame();
