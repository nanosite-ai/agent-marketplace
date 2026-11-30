() => {
  // chats in the list with an unread badge; live selectors 2026-11-30
  const side = document.querySelector("#pane-side");
  if (!side) return { chats: [], error: "the chat list is not on the page" };
  const clean = (s) => String(s || "").replace(/[‎‏‪-‮⁦-⁩]/g, "").trim();
  const chats = [];
  for (const row of side.querySelectorAll('[role="listitem"], [role="row"]')) {
    const badge = [...row.querySelectorAll("[aria-label]")].find((b) => /unread message/i.test(b.getAttribute("aria-label") || ""));
    if (!badge) continue;
    const name = row.querySelector("span[title]");
    chats.push({ chat: clean(name ? name.getAttribute("title") : row.innerText.split("\n")[0]), unread: Number.parseInt(clean(badge.textContent), 10) || 1 });
  }
  return { chats };
}
