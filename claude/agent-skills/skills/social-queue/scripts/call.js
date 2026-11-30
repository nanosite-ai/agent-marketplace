async ({ op, body } = {}) => {
  // one call to the Social Command Center's agent API, from its logged-in tab; no body = GET
  if (!/^[a-z-]+(\?[\w=&.,-]*)?$/.test(String(op || ""))) return { ok: false, error: "op must be an agent endpoint, e.g. lease" };
  const res = await fetch("/api/social-center/agent/" + op, body === undefined ? { credentials: "include" } : { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  let json = null;
  try {
    json = await res.json();
  } catch {}
  if (!res.ok) return { ok: false, status: res.status, error: (json && (json.error || json.message)) || res.statusText };
  // a lease returns only what posting needs, so it costs a few lines of tokens, not the whole job record
  if (op === "lease" && json && Array.isArray(json.jobs))
    json.jobs = json.jobs.map((j) => ({ leaseId: j.leaseId, postId: j.postId, targetIndex: j.targetIndex, platform: j.platform, action: j.action, title: j.title, body: j.body, destination: j.destination, media: j.media, firstComment: j.firstComment, threadRef: j.threadRef, recipientRef: j.recipientRef, externalUrl: j.externalUrl }));
  return { ok: true, status: res.status, ...(json || {}) };
}
