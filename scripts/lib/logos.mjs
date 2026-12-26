/**
 * Logo fetch / verify helpers. Prefer Simple Icons SVGs (CC0).
 */

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import {
  LOGO_DIR,
  logoFileExists,
  inferLogoSlug,
} from "../../src/lib/last-30-days-core.mjs";

/** Prefer a pinned Simple Icons release that still ships common brand marks. */
const SIMPLE_ICONS_SOURCES = [
  "https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons",
  "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons",
  "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons",
];

/** Ecosystem fallbacks we always try to keep on hand. */
export const CORE_LOGO_SLUGS = [
  "github",
  "npm",
  "pypi",
  "huggingface",
  "microsoft",
  "openai",
  "anthropic",
  "amazonaws",
  "googlegemini",
  "elasticsearch",
  "docker",
  "python",
  "nodedotjs",
  "vite",
  "paloaltonetworks",
  "crowdstrike",
  "kaspersky",
  "jfrog",
  "posthog",
  "perplexity",
  "cisco",
  "sophos",
  "checkpoint",
  "bitdefender",
];

export function ensureLogoDir() {
  mkdirSync(LOGO_DIR, { recursive: true });
}

export async function fetchSimpleIcon(slug, { timeoutMs = 15000 } = {}) {
  const errors = [];
  for (const base of SIMPLE_ICONS_SOURCES) {
    const url = `${base}/${slug}.svg`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { "user-agent": "openattacks-logo-fetcher/1.0" },
      });
      if (!response.ok) {
        errors.push(`${base}: HTTP ${response.status}`);
        continue;
      }
      const svg = await response.text();
      if (!svg.includes("<svg")) {
        errors.push(`${base}: not an SVG`);
        continue;
      }
      // Force white fill so logos read on the dark tile.
      return tintLogoSvg(svg);
    } catch (error) {
      errors.push(`${base}: ${error.message}`);
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`No source for ${slug} (${errors.join("; ")})`);
}

export function tintLogoSvg(svg) {
  let out = svg;
  // Strip fixed brand fills so the tile can show a uniform white mark.
  out = out.replace(/\sfill="(?!none)[^"]*"/gi, "");
  out = out.replace(/<svg\b([^>]*)>/i, (match, attrs) => {
    if (/\bfill=/i.test(attrs)) return match;
    return `<svg${attrs} fill="#ffffff">`;
  });
  if (!/\bfill="#ffffff"/i.test(out))
    out = out.replace(/<svg\b/i, '<svg fill="#ffffff" ');
  return out;
}

export async function writeLogo(slug, { force = false } = {}) {
  ensureLogoDir();
  const dest = join(LOGO_DIR, `${slug}.svg`);
  if (!force && existsSync(dest)) return { slug, path: dest, skipped: true };
  const svg = await fetchSimpleIcon(slug);
  writeFileSync(dest, `${svg.trim()}\n`);
  return { slug, path: dest, skipped: false };
}

export function readPresentation(id, directory) {
  const file = join(directory, `${id}.json`);
  if (!existsSync(file)) return null;
  return JSON.parse(readFileSync(file, "utf8"));
}

export function writePresentation(id, data, directory) {
  const file = join(directory, `${id}.json`);
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

const SLUG_LABELS = {
  huggingface: "Hugging Face",
  github: "GitHub",
  npm: "npm",
  pypi: "PyPI",
  microsoft: "Microsoft",
  openai: "OpenAI",
  anthropic: "Anthropic",
  amazonaws: "AWS",
  googlegemini: "Gemini",
  elasticsearch: "Elastic",
  docker: "Docker",
  python: "Python",
  nodedotjs: "Node.js",
  vite: "Vite",
  paloaltonetworks: "Unit 42",
  kaspersky: "Kaspersky",
  jfrog: "JFrog",
  posthog: "PostHog",
  perplexity: "Perplexity",
  cisco: "Cisco",
  bitdefender: "Bitdefender",
  windows: "Windows",
  deepseek: "DeepSeek",
};

function impactFromText(attack, presentation = {}) {
  const text = [
    presentation.title,
    attack.name,
    attack.technique_summary,
    ...(attack.ai_tooling_and_models || []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (/clickfix|win\+?r|fake fix/.test(text)) return "ClickFix lure";
  if (/supply.?chain|typosquat|slopsquat|rotsquat|pypi|npm worm/.test(text))
    return "Supply chain";
  if (/prompt.?injection/.test(text)) return "Prompt injection";
  if (/credential|secret.?theft|api.?key|token/.test(text))
    return "Credential theft";
  if (/ransom/.test(text)) return "Ransomware assist";
  if (/mcp/.test(text)) return "MCP abuse";
  if (/deepfake|recruit/.test(text)) return "AI social eng.";
  if (/pickle|gguf|model/.test(text)) return "Malicious model";
  if (/cve-|rce|zero.?day|vulnerab/.test(text)) return "Vulnerability";
  if (/artex|agentic|aof\b/.test(text)) return "Agentic intrusion";
  const roleImpacts = {
    ai_agent_or_mcp_as_target: "Agent / MCP target",
    attacker_uses_ai_as_operator: "AI as operator",
    ai_tool_as_lure: "AI tool lure",
    llm_generated_malware: "LLM-made malware",
    ai_credential_theft: "Credential theft",
    ai_infra_as_c2: "AI infra as C2",
    other: "AI-enabled attack",
  };
  if (roleImpacts[attack.ai_role]) return roleImpacts[attack.ai_role];
  if (presentation.evidence === "vulnerability") return "Vulnerability";
  if (presentation.evidence === "campaign") return "Reported campaign";
  if (presentation.evidence === "analysis") return "Malware analysis";
  return "AI-enabled attack";
}

function titleFromText(attack, presentation = {}, slug) {
  const title = (presentation.title || attack.name || "").trim();
  const afterColon = title.match(/^[^:]{2,48}:\s+(.+)$/);
  const body = (afterColon ? afterColon[1] : title).trim();

  // If a known brand appears in the visible title, prefer its short label.
  if (slug && SLUG_LABELS[slug]) {
    const needle = Object.entries(SLUG_LABELS).find(([, label]) => label === SLUG_LABELS[slug])?.[0];
    const aliases = Object.entries(
      // local copy of common title spellings
      {
        huggingface: ["hugging face", "huggingface"],
        github: ["github"],
        npm: ["npm"],
        pypi: ["pypi"],
        microsoft: ["microsoft"],
        openai: ["openai"],
        anthropic: ["anthropic", "claude"],
        amazonaws: ["aws", "bedrock", "amazon"],
        elasticsearch: ["elastic"],
        posthog: ["posthog"],
        perplexity: ["perplexity"],
        vite: ["vite"],
        deepseek: ["deepseek"],
        windows: ["windows"],
        jfrog: ["jfrog"],
        kaspersky: ["kaspersky"],
      },
    );
    for (const [key, names] of aliases) {
      if (key !== slug) continue;
      if (names.some((n) => body.toLowerCase().includes(n) || title.toLowerCase().includes(n)))
        return SLUG_LABELS[slug];
    }
    void needle;
  }

  // Compact lead phrase: stop at a verb-ish break when possible.
  const clipped = body
    .replace(/^(the|a|an)\s+/i, "")
    .split(
      /\s+(?:push(?:es|ed)?|used?|uses|using|exposes?|exploits?|hijacks?|steals?|targets?|against|via|with|from|for|to|in|on)\s+/i,
    )[0]
    .split(/[–—,:.(]/)[0]
    .trim();
  const words = clipped.split(/\s+/).filter(Boolean);
  if (words.length && words.join(" ").length <= 40)
    return words.slice(0, 5).join(" ");
  return body.split(/\s+/).slice(0, 4).join(" ");
}

/**
 * Suggest impact / card_title when absent. Conservative: short, factual.
 * Pass { refresh: true } to replace prior auto-style card fields.
 */
export function suggestCardFields(
  attack,
  presentation = {},
  { refresh = false } = {},
) {
  const next = { ...presentation };
  if (!next.logo) {
    const slug = inferLogoSlug(attack, presentation);
    if (slug) next.logo = slug;
  }
  if (refresh || !next.card_title?.trim()) {
    next.card_title = titleFromText(attack, presentation, next.logo);
  }
  if (refresh || !next.impact?.trim()) {
    next.impact = impactFromText(attack, presentation);
  }
  return next;
}

export function verifyBundledLogos(slugs) {
  const ok = [];
  const missing = [];
  for (const slug of slugs) {
    if (logoFileExists(slug)) ok.push(slug);
    else missing.push(slug);
  }
  return { ok, missing };
}
