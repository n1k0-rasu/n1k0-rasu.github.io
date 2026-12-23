const list = document.querySelector("#games");
const message = document.querySelector("#message");
const buttons = document.querySelectorAll("[data-view]");

function setView(view) {
  list.classList.toggle("grid", view === "grid");
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    setView(button.dataset.view);
    try { localStorage.setItem("games-view", button.dataset.view); } catch {}
  });
}

function render(games) {
  let view = games.length > 1 ? "grid" : "list";
  try { view = localStorage.getItem("games-view") || view; } catch {}
  setView(view);
  document.querySelector("#count").textContent = games.length + "本";
  message.hidden = games.length > 0;
  message.textContent = "公開中のゲームはありません。";
  for (const game of games) {
    const card = document.querySelector("#card").content.firstElementChild.cloneNode(true);
    card.href = game.url;
    const cover = card.querySelector("img");
    if (game.beforeImage) {
      const pair = document.createElement("div");
      pair.className = "cover comparison";
      const before = new Image();
      before.src = game.beforeImage;
      before.alt = "";
      cover.replaceWith(pair);
      cover.classList.remove("cover");
      const title = document.createElement("span");
      title.className = "cover-title";
      title.setAttribute("aria-hidden", "true");
      const parts = game.highlight ? game.title.split(game.highlight) : [game.title];
      title.append(parts[0]);
      if (parts.length > 1) {
        const accent = document.createElement("span");
        accent.textContent = game.highlight;
        title.append(accent, parts.slice(1).join(game.highlight));
      }
      title.style.fontSize = Math.min(8.8, 78 / game.title.length) + "cqw";
      pair.append(before, cover, title);
    }
    cover.src = game.image;
    cover.alt = game.imageAlt || "";
    card.querySelector("h3").textContent = game.title;
    card.querySelector("p").textContent = game.description || "";
    for (const label of [game.genre, game.devices, game.size]) {
      if (!label) continue;
      const tag = document.createElement("span");
      tag.textContent = label;
      card.querySelector(".tags").append(tag);
    }
    list.append(card);
  }
}

fetch("games.json", { cache: "no-cache" })
  .then(response => {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  })
  .then(render)
  .catch(() => {
    message.hidden = false;
    message.textContent = "ゲーム一覧を読み込めませんでした。ページを再読み込みしてください。";
  });
