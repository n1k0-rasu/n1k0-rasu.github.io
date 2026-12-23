// games.json を読んで、ゲームの一覧を作る
const list = document.querySelector("#games");

function add(parent, tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

fetch("games.json", { cache: "no-cache" })
  .then((res) => {
    if (!res.ok) throw new Error(res.status);
    return res.json();
  })
  .then((games) => {
    list.replaceChildren();
    for (const game of games) {
      const card = add(list, "a", "game");
      card.href = game.url;
      if (game.color) card.style.setProperty("--color", game.color);
      const img = add(card, "img");
      img.src = game.image;
      img.alt = game.imageAlt || "";
      const text = add(card, "div", "text");
      add(text, "h2", "", game.title);
      add(text, "p", "", game.description);
      add(text, "p", "info", [game.devices, game.size].filter(Boolean).join(" / "));
      add(text, "span", "play", "あそぶ");
    }
  })
  .catch(() => {
    list.replaceChildren();
    add(list, "p", "message", "ゲーム一覧を読み込めませんでした。ページを再読み込みしてください。");
  });
