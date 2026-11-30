#!/usr/bin/env node
// Builds what is generated from the agent-agnostic content at the root:
// - marketplace.json: the index of skills/, mcp/ and rules/ (any agent reads this);
// - claude/agent-skills: a Claude Code plugin carrying copies of skills/ (a plugin cannot reach outside its folder),
//   listed in .claude-plugin/marketplace.json.
// `node scripts/build.mjs --check` fails when the generated files are out of date (CI runs it).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;

const frontmatter = (text) => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const out = {};
  for (const line of m ? m[1].split(/\r?\n/) : []) {
    const kv = /^([a-z_]+):\s*(.*)$/.exec(line);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return out;
};
const dirs = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);
const files = (d, ext) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith(ext)).sort() : []);
const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};

const skills = dirs(path.join(root, "skills")).map((name) => {
  if (!NAME.test(name)) fail(`skills/${name}: use lowercase letters, digits and dashes`);
  const md = path.join(root, "skills", name, "SKILL.md");
  if (!fs.existsSync(md)) fail(`skills/${name} has no SKILL.md`);
  const fm = frontmatter(fs.readFileSync(md, "utf8"));
  if (fm.name !== name || !fm.description) fail(`skills/${name}/SKILL.md needs name: ${name} and a description in its frontmatter`);
  const scripts = files(path.join(root, "skills", name, "scripts"), "").filter((f) => !f.startsWith("."));
  return { name, description: fm.description, path: `skills/${name}`, scripts };
});
const mcp = files(path.join(root, "mcp"), ".json").map((f) => {
  const name = f.slice(0, -5);
  if (!NAME.test(name)) fail(`mcp/${f}: use lowercase letters, digits and dashes`);
  const j = JSON.parse(fs.readFileSync(path.join(root, "mcp", f), "utf8"));
  if (!j.description || !j.server || (!j.server.command && !j.server.url)) fail(`mcp/${f} needs a description and a server with a command or a url`);
  return { name, description: j.description, path: `mcp/${f}` };
});
const rules = files(path.join(root, "rules"), ".md").map((f) => {
  const name = f.slice(0, -3);
  const fm = frontmatter(fs.readFileSync(path.join(root, "rules", f), "utf8"));
  if (fm.name !== name || !fm.description) fail(`rules/${f} needs name: ${name} and a description in its frontmatter`);
  return { name, description: fm.description, path: `rules/${f}` };
});

const want = new Map();
want.set("marketplace.json", `${JSON.stringify({ name: "nanosite", description: "Skills, MCP servers and rules for any agent, by nanosite.ai.", skills, mcp, rules }, null, 2)}\n`);

const plugin = "claude/agent-skills";
want.set(`${plugin}/.claude-plugin/plugin.json`, `${JSON.stringify({ name: "agent-skills", description: "By nanosite.ai. The agent marketplace's skills (scripts first, to save tokens) as a Claude Code plugin.", author: { name: "nanosite.ai", url: "https://nanosite.ai" }, license: "MIT" }, null, 2)}\n`);
for (const s of skills) {
  const from = path.join(root, s.path);
  for (const f of fs.readdirSync(from, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())) {
    const rel = path.relative(from, path.join(f.parentPath, f.name)).replace(/\\/g, "/");
    want.set(`${plugin}/skills/${s.name}/${rel}`, fs.readFileSync(path.join(f.parentPath, f.name), "utf8"));
  }
}

const cm = path.join(root, ".claude-plugin", "marketplace.json");
const catalog = JSON.parse(fs.readFileSync(cm, "utf8"));
const entry = { name: "agent-skills", source: `./${plugin}`, description: "By nanosite.ai. The agent marketplace's skills (scripts first, to save tokens).", author: { name: "nanosite.ai", url: "https://nanosite.ai" }, license: "MIT", category: "productivity" };
catalog.plugins = [...catalog.plugins.filter((p) => p.name !== "agent-skills"), entry];
want.set(".claude-plugin/marketplace.json", `${JSON.stringify(catalog, null, 2)}\n`);

// whatever is under the generated plugin's skills/ and not wanted is stale
const have = path.join(root, plugin, "skills");
const stale = fs.existsSync(have)
  ? fs.readdirSync(have, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => `${plugin}/skills/${path.relative(have, path.join(e.parentPath, e.name)).replace(/\\/g, "/")}`).filter((p) => !want.has(p))
  : [];

const off = [...want].filter(([p, text]) => !fs.existsSync(path.join(root, p)) || fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n") !== text.replace(/\r\n/g, "\n")).map(([p]) => p);
if (check) {
  if (off.length || stale.length) fail(`out of date, run node scripts/build.mjs:\n${[...off, ...stale].join("\n")}`);
  console.log("up to date");
} else {
  for (const p of stale) fs.rmSync(path.join(root, p));
  for (const p of off) {
    fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true });
    fs.writeFileSync(path.join(root, p), want.get(p));
  }
  console.log(`wrote ${off.length} file(s), removed ${stale.length}`);
}
