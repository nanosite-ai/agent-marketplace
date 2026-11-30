async ({ url } = {}) => {
  // a job's media file as base64 (it needs the same login), to save before an upload
  const res = await fetch(String(url || ""), { credentials: "include" });
  if (!res.ok) return { ok: false, status: res.status };
  const buf = new Uint8Array(await res.arrayBuffer());
  let bin = "";
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { ok: true, type: res.headers.get("content-type"), base64: btoa(bin) };
}
