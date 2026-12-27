/**
 * Multi-color / brand-faithful SVG marks for dark logo tiles.
 * Prefer these over Simple Icons when a true multi-color lockup matters.
 */

/** Official-ish multi-color SVGs (viewBox 0 0 24 24 unless noted). */
export const MULTICOLOR_SVGS = {
  microsoft: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Microsoft</title><path fill="#F25022" d="M1 1h10v10H1z"/><path fill="#7FBA00" d="M13 1h10v10H13z"/><path fill="#00A4EF" d="M1 13h10v10H1z"/><path fill="#FFB900" d="M13 13h10v10H13z"/></svg>`,
  huggingface: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Hugging Face</title><circle cx="12" cy="12" r="11" fill="#FFD21E"/><circle cx="8.2" cy="10.2" r="1.35" fill="#1a1a1a"/><circle cx="15.8" cy="10.2" r="1.35" fill="#1a1a1a"/><path fill="none" stroke="#1a1a1a" stroke-width="1.4" stroke-linecap="round" d="M7.8 14.6c1.2 1.8 2.9 2.7 4.2 2.7s3-0.9 4.2-2.7"/><path fill="#FF9F43" d="M10.2 12.4c0 1.1.8 1.9 1.8 1.9s1.8-.8 1.8-1.9"/></svg>`,
  amazonaws: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>AWS</title><path fill="#FFFFFF" d="M6.2 8.1h1.7l1.5 5.4h.1l1.6-5.4H13l-2.4 7.2H9Z"/><path fill="#FFFFFF" d="M13.4 10.8c0-.7.5-1.1 1.4-1.1.7 0 1.2.2 1.6.5l.5-1.2A3 3 0 0 0 14.7 8c-1.8 0-3 1-3 2.7 0 1.8 1 2.5 2.5 2.9l.7.2c.7.2 1 .4 1 .8 0 .5-.5.8-1.2.8-.8 0-1.5-.3-2-.7l-.6 1.2c.6.5 1.6.9 2.7.9 1.9 0 3.1-1 3.1-2.7 0-1.9-1.1-2.6-2.6-3l-.7-.2c-.6-.2-.9-.4-.9-.8Z"/><path fill="#FF9900" d="M4.2 17.2c2.4 1.8 5.5 2.8 8.7 2.8 3.5 0 6.7-1.2 9.1-3.3.3-.3 0-.6-.3-.5-2.6 1.7-5.6 2.5-8.8 2.5-3.3 0-6.5-.9-9.1-2.6-.4-.2-.7.2-.4.6Z"/><path fill="#FF9900" d="M20.6 16.2c.3-.4.9-.2.8.3-.5 2.1-.4 2.5-.1 3.3.1.3-.1.4-.4.3-1.1-.5-1.3-.9-1.6-2.7-.1-.4.2-.8.5-.7.4 0 .7.2.8.5Z"/></svg>`,
  pypi: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>PyPI</title><path fill="#3775A9" d="M12 2c-3.3 0-3.7.1-4.9.2C5 2.5 4 3.7 4 6.2v2.7h8.1v.9H4.7C2.3 9.8 1 11.2 1 13.8c0 2.7 1.3 4 3.7 4.2 0 0 1.8.2 4.3.2v-2.1c0-1.8.7-3 3-3h4.1c1.9 0 2.9-1 2.9-2.9V6.2C19 3.5 17.7 2.3 15 2.2 13.8 2.1 15.3 2 12 2zm-2.2 1.8a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/><path fill="#FFD43B" d="M12 22c3.3 0 3.7-.1 4.9-.2 2.1-.3 3.1-1.5 3.1-4v-2.7h-8.1v-.9h7.4c2.4 0 3.7-1.4 3.7-4 0-2.7-1.3-4-3.7-4.2 0 0-1.8-.2-4.3-.2v2.1c0 1.8-.7 3-3 3H8c-1.9 0-2.9 1-2.9 2.9v3.1C5 20.5 6.3 21.7 9 21.8c1.2.1-.3.2 3 .2zm2.2-1.8a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"/></svg>`,
  openai: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>OpenAI</title><path fill="#10A37F" d="M22.28 9.86a5.98 5.98 0 0 0-.52-4.9 6.05 6.05 0 0 0-6.5-2.91A5.98 5.98 0 0 0 10.05.15a6.06 6.06 0 0 0-5.72 4.15 5.98 5.98 0 0 0-4.01 2.9 6.06 6.06 0 0 0 .74 7.1 5.98 5.98 0 0 0 .52 4.9 6.05 6.05 0 0 0 6.5 2.91 5.98 5.98 0 0 0 5.22 1.9 6.06 6.06 0 0 0 5.72-4.15 5.98 5.98 0 0 0 4.01-2.9 6.06 6.06 0 0 0-.74-7.1zM13.9 21.12a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.67V7.97l2.02 1.17a.07.07 0 0 1 .04.05v5.57a4.5 4.5 0 0 1-4.49 4.36zM4.27 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76c.24.14.54.14.78 0l5.83-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.13-1.64zM3.1 7.98a4.48 4.48 0 0 1 2.34-1.97l0 5.65c0 .28.15.53.39.67l5.83 3.37-2.02 1.17a.08.08 0 0 1-.07 0L4.74 14.1A4.5 4.5 0 0 1 3.1 7.98zm14.97 3.32-5.83-3.37 2.02-1.17a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.11v-5.65a.77.77 0 0 0-.41-.71zm2.01-3.03-.14-.08-4.78-2.76a.78.78 0 0 0-.78 0L8.55 8.8V6.47a.08.08 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.67 4.65zM8.54 12.77l-2.02-1.17a.07.07 0 0 1-.04-.05V6.0a4.5 4.5 0 0 1 7.37-3.46l-.14.08-4.78 2.76a.79.79 0 0 0-.39.67v5.72zm1.1-2.37L12 9.13l2.36 1.36v2.72L12 14.58l-2.36-1.36V10.4z"/></svg>`,
  anthropic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Anthropic</title><path fill="#D4A27F" d="M13.83 3h3.64L24 20.5h-3.5l-1.48-3.73H9.12L7.64 20.5H4.15L11.68 3h2.15zm.4 4.1-3.1 7.87h6.2l-3.1-7.87zM5.2 3h3.4L3.5 20.5H0L5.2 3z"/></svg>`,
  github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>GitHub</title><path fill="#F0F6FC" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.4.1-3 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.1 2.7.1 3 0.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>`,
  deepseek: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>DeepSeek</title><path fill="#4D6BFE" d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2zm-1.2 4.5c-2.8.4-4.8 2.8-4.8 5.7 0 3.3 2.4 6 5.7 6.2 2.6.2 5-1.5 5.8-3.9.2-.7-.4-1.2-1-1l-2.3.7c-.5.2-1.1-.1-1.2-.6l-.4-1.5c-.1-.5.2-1 .7-1.1l2.5-.6c.7-.2.9-1.1.4-1.6-1.5-1.5-3.7-2.2-5.4-1.9z"/></svg>`,
  posthog: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>PostHog</title><path fill="#F9BD2B" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.2a2.4 2.4 0 1 1-2.4 2.4A2.4 2.4 0 0 1 12 5.2zm-4.8 9.3a4.8 4.8 0 0 1 9.6 0z"/><circle cx="12" cy="7.6" r="1.2" fill="#1C1C1C"/></svg>`,
  elasticsearch: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Elastic</title><path fill="#00BFB3" d="M12 2C6.5 2 2 6.5 2 12h7.2A2.8 2.8 0 0 0 12 9.2V2z"/><path fill="#FEC514" d="M12 2v7.2A2.8 2.8 0 0 1 14.8 12H22C22 6.5 17.5 2 12 2z"/><path fill="#F04E98" d="M2 12c0 5.5 4.5 10 10 10v-7.2A2.8 2.8 0 0 1 9.2 12H2z"/><path fill="#00A9E5" d="M14.8 12A2.8 2.8 0 0 1 12 14.8V22c5.5 0 10-4.5 10-10h-7.2z"/></svg>`,
  vite: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Vite</title><path fill="#41D1FF" d="M12.4 2.2 2.1 4.7l1.8 14.6L12 22.2l8.1-2.9 1.8-14.6z"/><path fill="#BD34FE" d="m12.4 2.2-.3 18.7 8.1-2.9 1.8-14.6z"/><path fill="#FFD62E" d="M12.1 6.4 7.6 14.7h2.1l.9-1.8h3.1l.8 1.8h2.2L12.1 6.4zm0 3.1.9 2.1h-1.9z"/></svg>`,
  citrix: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Citrix</title><path fill="#5B8DEF" d="M3 7.5h5.2c2.7 0 4.3 1.4 4.3 3.7S11 15 8.2 15H5.2v4.5H3zm2.2 2v3.5h2.8c1.2 0 2-.6 2-1.8s-.8-1.7-2-1.7z"/><path fill="#84BD00" d="M13.5 7.5H21v2h-5.3v1.6H20v2h-4.3V15H21v2h-7.5z"/></svg>`,
  ivanti: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Ivanti</title><path fill="#E31C79" d="M4 5h3.2v14H4zm5.2 0h3.1L16 12.2 19.7 5H23l-5.2 9.2V19h-3.2v-4.8z"/></svg>`,
  julia: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Julia</title><circle cx="12" cy="6.2" r="3.2" fill="#CB3C33"/><circle cx="6.5" cy="16.2" r="3.2" fill="#389826"/><circle cx="17.5" cy="16.2" r="3.2" fill="#9558B2"/></svg>`,
  paloaltonetworks: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>Palo Alto Networks</title><path fill="#FA582D" d="M3 4h7.2L14 12 10.2 20H3l3.8-8zm10.8 0H21l-3.8 8L21 20h-7.2L10.2 12z"/></svg>`,
  litellm: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>LiteLLM</title><path fill="#6EE7B7" d="M4.5 5.5h3.6v13H4.5zm5 0H17c2.2 0 3.7 1.3 3.7 3.4 0 1.5-.9 2.6-2.3 3.1l3.1 6.5h-3.9l-2.6-5.5h-.7V18.5h-3.8zm3.8 2.7v2.4H16c.9 0 1.4-.5 1.4-1.2s-.5-1.2-1.4-1.2z"/></svg>`,
};

/** Single-color brand hex values for Simple Icons path SVGs. */
export const BRAND_COLORS = {
  github: "#F0F6FC",
  npm: "#CB3837",
  pypi: "#3775A9",
  huggingface: "#FFD21E",
  microsoft: "#00A4EF",
  openai: "#10A37F",
  anthropic: "#D4A27F",
  amazonaws: "#FF9900",
  googlegemini: "#8E75B2",
  elasticsearch: "#00BFB3",
  docker: "#2496ED",
  python: "#3776AB",
  nodedotjs: "#339933",
  vite: "#646CFF",
  paloaltonetworks: "#FA582D",
  crowdstrike: "#EC0000",
  kaspersky: "#006D5C",
  jfrog: "#40BE46",
  posthog: "#F9BD2B",
  perplexity: "#1FB8CD",
  cisco: "#1BA0D7",
  sophos: "#0077C5",
  checkpoint: "#E97725",
  bitdefender: "#ED1C24",
  deepseek: "#4D6BFE",
  windows: "#0078D6",
  google: "#4285F4",
  meta: "#0866FF",
  citrix: "#00005F",
  ivanti: "#E31C79",
  julia: "#9558B2",
  litellm: "#6EE7B7",
};

export function colorizeSimpleIcon(svg, hex) {
  if (!hex) return svg;
  let out = svg.replace(/\sfill="(?!none)[^"]*"/gi, "");
  out = out.replace(/<svg\b([^>]*)>/i, (_m, attrs) => {
    const cleaned = String(attrs).replace(/\sfill="[^"]*"/gi, "");
    return `<svg${cleaned} fill="${hex}">`;
  });
  return out;
}
