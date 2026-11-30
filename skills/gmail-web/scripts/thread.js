() => {
  // the open thread: its subject (h2.hP) and each expanded message (.adn) with its sender and body (.a3s)
  const clean = (s) => String(s || "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  const subject = document.querySelector("h2.hP");
  if (!subject) return { subject: null, messages: [], error: "no thread is open" };
  const messages = [...document.querySelectorAll(".adn")].map((m) => {
    const from = m.querySelector(".gD[email]");
    const body = m.querySelector(".a3s");
    return { from: from ? `${clean(from.getAttribute("name") || from.textContent)} <${from.getAttribute("email")}>` : "", text: clean(body ? body.innerText : "") };
  });
  return { subject: clean(subject.textContent), messages };
}
