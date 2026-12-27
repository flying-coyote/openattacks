/**
 * Rolling last-30-days selection and card display helpers.
 * Shared by the PNG generator, logo scripts, and the preview page.
 */

import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const LAST_30_DAYS_LIMIT = 30;
export const LAST_30_DAYS_WINDOW = 30;
export const LOGO_DIR = fileURLToPath(new URL("../../public/logos/", import.meta.url));

/** Short impact lines when presentation.impact is absent. */
export const IMPACT_FROM_EVIDENCE = {
  campaign: "Reported campaign",
  vulnerability: "Vulnerability",
  research: "Research demo",
  claim: "Unverified claim",
  analysis: "Malware analysis",
  provider: "Provider report",
  finding: "Scanner finding",
  qualified: "Qualified report",
  unclassified: "Catalog entry",
};

/**
 * How to read a card: does the logo mark a breached org, an ecosystem
 * surface, offensive tooling, or a research/telemetry disclosure?
 */
export const CARD_KINDS = {
  incident: {
    id: "incident",
    label: "Org incident",
    short: "Incident",
  },
  ecosystem: {
    id: "ecosystem",
    label: "Ecosystem",
    short: "Ecosystem",
  },
  tooling: {
    id: "tooling",
    label: "AOF / tooling",
    short: "Tooling",
  },
  research: {
    id: "research",
    label: "Research",
    short: "Research",
  },
};

/** Known brand / ecosystem logos (Simple Icons slug or bundled filename stem). */
export const LOGO_ALIASES = {
  microsoft: "microsoft",
  github: "github",
  "hugging face": "huggingface",
  huggingface: "huggingface",
  npm: "npm",
  pypi: "pypi",
  openai: "openai",
  anthropic: "anthropic",
  claude: "anthropic",
  google: "google",
  gemini: "googlegemini",
  amazon: "amazonaws",
  aws: "amazonaws",
  amazonaws: "amazonaws",
  bedrock: "amazonaws",
  elastic: "elasticsearch",
  elasticsearch: "elasticsearch",
  crowdstrike: "crowdstrike",
  cisco: "cisco",
  sophos: "sophos",
  kaspersky: "kaspersky",
  ivanti: "ivanti",
  posthog: "posthog",
  perplexity: "perplexity",
  deepseek: "deepseek",
  cursor: "cursor",
  roblox: "roblox",
  vite: "vite",
  "node.js": "nodedotjs",
  node: "nodedotjs",
  python: "python",
  docker: "docker",
  slack: "slack",
  discord: "discord",
  telegram: "telegram",
  meta: "meta",
  facebook: "meta",
  apple: "apple",
  linux: "linux",
  windows: "windows",
  android: "android",
  chrome: "googlechrome",
  firefox: "firefoxbrowser",
  jfrog: "jfrog",
  "unit 42": "paloaltonetworks",
  "palo alto": "paloaltonetworks",
  fbi: "federalbureauofinvestigation",
  cisa: "cisa",
  "check point": "checkpoint",
  checkpoint: "checkpoint",
  bitdefender: "bitdefender",
  canada: "canada",
  "united kingdom": "unitedkingdom",
  uk: "unitedkingdom",
  citrix: "citrix",
  netscaler: "citrix",
  julia: "julia",
  litellm: "litellm",
};

export function dateKey(date) {
  return date.length === 7 ? `${date}-01` : date;
}

export function parseAsOf(value) {
  if (!value) {
    const now = new Date();
    return new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
  }
  const raw = String(value).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw))
    throw new Error(`Invalid --as-of date (want YYYY-MM-DD): ${value}`);
  return new Date(`${raw}T12:00:00Z`);
}

export function windowRange(asOf = parseAsOf(), days = LAST_30_DAYS_WINDOW) {
  const end = new Date(asOf);
  end.setUTCHours(12, 0, 0, 0);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  return { start, end, days };
}

export function inWindow(dateReported, { start, end }) {
  const key = dateKey(dateReported);
  const reported = new Date(`${key}T12:00:00Z`);
  return reported >= start && reported <= end;
}

export function formatRangeLabel({ start, end }) {
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const startFmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
    timeZone: "UTC",
  }).format(start);
  const endFmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(end);
  return `${startFmt.toUpperCase()} – ${endFmt.toUpperCase()}`;
}

export function formatRangeFooter({ start, end }) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
}

/**
 * Newest-first selection from a rolling window, capped at `limit` (default 30).
 * @param {object[]} attacks
 * @param {{ asOf?: string, limit?: number, days?: number }} [options]
 */
export function selectLast30Days(
  attacks,
  { asOf, limit = LAST_30_DAYS_LIMIT, days = LAST_30_DAYS_WINDOW } = {},
) {
  const range = windowRange(parseAsOf(asOf), days);
  const selected = attacks
    .filter((attack) => inWindow(attack.date_reported, range))
    .sort(
      (a, b) =>
        dateKey(b.date_reported).localeCompare(dateKey(a.date_reported)) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, limit);
  return { selected, range, totalInWindow: attacks.filter((a) => inWindow(a.date_reported, range)).length };
}

export function gridColumns(count) {
  if (count <= 0) return 1;
  if (count <= 4) return count;
  return 5;
}

/** Prefer curated card_title; otherwise a short title from presentation or name. */
export function cardTitle(attack, presentation = {}) {
  const curated = presentation.card_title?.trim();
  if (curated) return curated;
  const title = (presentation.title || attack.name || "").trim();
  // "Org: Target did X" → prefer the clause after the first colon when short enough.
  const colon = title.match(/^[^:]{2,40}:\s+(.+)$/);
  if (colon) {
    const after = colon[1].replace(/\s+/g, " ").trim();
    const words = after.split(" ");
    if (words.length <= 6) return after;
    return words.slice(0, 5).join(" ");
  }
  const words = title.split(/\s+/);
  if (words.length <= 6) return title;
  return `${words.slice(0, 5).join(" ")}…`;
}

export function cardImpact(attack, presentation = {}, roles = {}) {
  const curated = presentation.impact?.trim();
  if (curated) return curated;
  const evidence = presentation.evidence;
  if (evidence && IMPACT_FROM_EVIDENCE[evidence])
    return IMPACT_FROM_EVIDENCE[evidence];
  const role = roles[attack.ai_role];
  if (role?.short) return role.short;
  return "AI-enabled attack";
}

export function cardKind(attack, presentation = {}) {
  const curated = presentation.card_kind;
  if (curated && CARD_KINDS[curated]) return CARD_KINDS[curated];
  const text = [
    presentation.title,
    attack.name,
    attack.technique_summary,
    attack.victims_and_sectors,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (
    presentation.evidence === "research" ||
    presentation.evidence === "finding" ||
    presentation.evidence === "provider" ||
    presentation.evidence === "analysis"
  )
    return CARD_KINDS.research;
  if (
    /supply.?chain|typosquat|rotsquat|slopsquat|pypi|npm|hugging\s*face|skills\.sh|clickfix/.test(
      text,
    )
  )
    return CARD_KINDS.ecosystem;
  if (
    /\baof\b|artex|cyberstrike|oktos|hermes|agentic offensive|mcp gateway|mooncrack|nemesiis/.test(
      text,
    )
  )
    return CARD_KINDS.tooling;
  if (/breach|suspend|webshell|compromis|incident/.test(text))
    return CARD_KINDS.incident;
  if (presentation.evidence === "vulnerability") return CARD_KINDS.research;
  if (presentation.evidence === "campaign") return CARD_KINDS.tooling;
  return CARD_KINDS.research;
}

export function logoFileExists(slug) {
  if (!slug) return false;
  for (const ext of [".svg", ".png", ".webp"]) {
    if (existsSync(join(LOGO_DIR, `${slug}${ext}`))) return `${slug}${ext}`;
  }
  return null;
}

/** Public site path for a bundled logo, or null. */
export function logoPublicPath(slug, base = "/") {
  const file = logoFileExists(slug);
  if (!file) return null;
  const root = String(base).replace(/\/$/, "");
  return `${root}/logos/${file}`;
}

function matchAlias(texts) {
  const normalized = texts.filter(Boolean).map((value) => String(value).toLowerCase());
  // Longer needles first so "hugging face" wins over weaker matches.
  const needles = Object.keys(LOGO_ALIASES).sort((a, b) => b.length - a.length);
  for (const needle of needles) {
    if (normalized.some((text) => text.includes(needle)))
      return LOGO_ALIASES[needle];
  }
  return null;
}

/**
 * Infer a logo slug from presentation, org, name, id, and tooling.
 * Does not require the asset to exist. Prefers title/name over free-text
 * technique summaries so "GitHub" in a report body does not steal the mark.
 */
export function inferLogoSlug(attack, presentation = {}) {
  // Explicit logo (including null/"" to force monogram) wins over inference.
  if (Object.hasOwn(presentation, "logo")) {
    const value = presentation.logo;
    if (typeof value === "string" && value.trim())
      return value.trim().toLowerCase();
    return null;
  }

  const primary = matchAlias([
    presentation.card_title,
    presentation.title,
    attack.name,
    attack.org,
    attack.id?.replace(/-/g, " "),
  ]);
  if (primary) return primary;

  const ecosystem = matchAlias([
    ...(attack.ai_tooling_and_models || []),
    ...(attack.other_tooling || []),
    attack.victims_and_sectors,
  ]);
  if (
    ecosystem &&
    ["github", "npm", "pypi", "huggingface", "docker", "python", "nodedotjs", "vite"].includes(
      ecosystem,
    )
  )
    return ecosystem;

  return null;
}

export function resolveLogo(attack, presentation = {}, base = "/") {
  const slug = inferLogoSlug(attack, presentation);
  if (!slug) return { slug: null, path: null, fallback: "monogram" };
  const path = logoPublicPath(slug, base);
  if (path) return { slug, path, fallback: null };
  return { slug, path: null, fallback: "monogram" };
}

export function monogram(label) {
  const words = String(label || "")
    .replace(/[^A-Za-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return "OA";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function buildCards(attacks, presentations, roles = {}, base = "/") {
  return attacks.map((attack, index) => {
    const presentation = presentations[attack.id] || {};
    const title = cardTitle(attack, presentation);
    const impact = cardImpact(attack, presentation, roles);
    const kind = cardKind(attack, presentation);
    const logo = resolveLogo(attack, presentation, base);
    return {
      index: index + 1,
      id: attack.id,
      title,
      impact,
      kind,
      subtitle: `${kind.short} · ${impact}`,
      logo,
      monogram: monogram(title),
      date_reported: attack.date_reported,
      href: `${String(base).replace(/\/$/, "")}/attacks/${attack.id}/`,
    };
  });
}
