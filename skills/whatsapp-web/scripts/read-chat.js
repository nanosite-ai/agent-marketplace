(args) => {
  // the open chat's last messages, oldest first; live selectors 2026-11-30
  const last = Math.min(Math.max(Number(args && args.last) || 10, 1), 50);
  const main = document.querySelector("#main");
  if (!main) return { chat: null, messages: [], error: "no chat is open" };
  const clean = (s) => String(s || "").replace(/[‎‏‪-‮⁦-⁩]/g, "").replace(/\s+$/, "");
  const title = main.querySelector('header [data-testid="conversation-info-header-chat-title"], header span[dir="auto"]');
  const rows = [...main.querySelectorAll("[data-id]")].filter((e) => !e.parentElement.closest("[data-id]") && /^(true|false)_/.test(e.getAttribute("data-id")));
  const messages = rows.slice(-last).map((e) => {
    const plain = [...e.querySelectorAll("[data-pre-plain-text]")].pop();
    const own = plain ? [...plain.querySelectorAll(".selectable-text")].pop() || plain : null;
    return { dir: e.getAttribute("data-id").startsWith("true_") ? "out" : "in", text: clean(own ? own.innerText : "(no text: media)") };
  });
  return { chat: title ? clean(title.textContent) : null, messages };
}
