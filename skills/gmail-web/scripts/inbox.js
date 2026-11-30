(args) => {
  // the message list on screen; Gmail's rows are tr.zA (unread: .zE)
  const max = Math.min(Math.max(Number(args && args.max) || 20, 1), 100);
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const rows = [...document.querySelectorAll("tr.zA")].slice(0, max).map((r) => {
    const from = r.querySelector("[email]");
    return {
      from: clean(from ? `${from.getAttribute("name") || from.textContent} <${from.getAttribute("email")}>` : ""),
      subject: clean((r.querySelector(".bog") || {}).textContent),
      snippet: clean((r.querySelector(".y2") || {}).textContent).replace(/^[-–]\s*/, ""),
      unread: r.classList.contains("zE"),
    };
  });
  return { rows };
}
