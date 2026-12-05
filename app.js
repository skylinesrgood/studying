const games = (Array.isArray(window.GAME_CATALOG) ? window.GAME_CATALOG : [])
  .filter((game) => game && game.title && game.url)
  .map((game) => ({ ...game, category: game.category || "Game", accent: game.accent || "#77d5ff" }));
const grid = document.querySelector("#gameGrid");
const searchInput = document.querySelector("#searchInput");
const resultTitle = document.querySelector("#resultTitle");
const resultCount = document.querySelector("#resultCount");
const dialog = document.querySelector("#playerDialog");
const frame = document.querySelector("#gameFrame");
const playerTitle = document.querySelector("#playerTitle");
const playerMeta = document.querySelector("#playerMeta");
const closeButton = document.querySelector("#closeButton");
const fullscreenButton = document.querySelector("#fullscreenButton");

function filteredGames() {
  const query = searchInput.value.trim().toLowerCase();

  return games.filter((game) => {
    return `${game.title} ${game.category} ${game.slug}`
      .toLowerCase()
      .includes(query);
  });
}

function render() {
  const visible = filteredGames();
  grid.innerHTML = "";
  resultTitle.textContent = "All games";
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "game" : "games"}`;

  visible.forEach((game) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "game-card";
    card.style.setProperty("--accent", game.accent);
    card.innerHTML = `
      <span class="thumb-wrap">
        <span class="thumb-fallback">${escapeHtml(game.title)}</span>
      </span>
      <span class="game-category">${escapeHtml(game.category)}</span>
    `;
    card.addEventListener("click", () => openGame(game));
    grid.append(card);
  });
}

function openGame(game) {
  playerTitle.textContent = game.title;
  playerMeta.textContent = `${game.category} | Credit: ${game.credit || "see game page"}`;
  frame.src = game.url;
  dialog.showModal();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}



function startFog() {
  if (!window.VANTA?.FOG) return;

  window.VANTA.FOG({
    el: "#vanta-bg",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    highlightColor: 0xffce,
    midtoneColor: 0xffce,
    lowlightColor: 0xffce,
    baseColor: 0x000000,
    blurFactor: 0.26,
    speed: 0.80,
    zoom: 0.40
  });
}

searchInput.addEventListener("input", render);
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  frame.src = "about:blank";
});
fullscreenButton.addEventListener("click", () => {
  if (frame.requestFullscreen) frame.requestFullscreen();
});

startFog();
render();


