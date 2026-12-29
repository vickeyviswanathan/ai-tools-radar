// Automated 4x/Day AI Failures, Breaches & Lab Blind-Spots RSS Scraper
// Zero-dependency Node 22 fetch + XML parse, anti-PR/anti-paywall filters, permanent ledger persistence.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const LEDGER_PATH = "./data/ai-failures-ledger.json";
const LIVE_OUT_PATH = "./public/data/ai-failures-live.json";

const PAYWALL_DOMAINS = [
  "nytimes.com", "wsj.com", "bloomberg.com", "ft.com",
  "washingtonpost.com", "theinformation.com", "barrons.com", "businessinsider.com"
];

const AI_TERMS_RE = /\b(ai|llm|chatbot|chatgpt|openai|anthropic|claude|gemini|deepmind|copilot|deepseek|grok|xai|llama|mistral|perplexity|qwen|mcp|langchain|langflow|litellm|ollama|vllm|cursor|replit|agentic|ai agent|prompt injection|jailbreak|deepfake|hallucinat|alignment faking|sycophancy|model weights|rag)\b/i;
const FAILURE_TERMS_RE = /\b(breach|leak|leaked|exposes?|exposed|vulnerability|cve-\d{4}-\d+|zero-day|0-day|exploit|rce|hack|hacked|hijack|backdoor|poison|injection|jailbreak|bypass|outage|lawsuit|sued|sanctioned|fined|deleted|wiped|sandbox escape|blackmail|scheming|misuse|fraud|scam|flaw|bug|compromise|theft|stolen)\b/i;
const PR_NOISE_RE = /\b(raises \$|series [abcde]|valuation|stock price|shares surge|earnings|quarterly results|announces new|launches new|top 10 ai tools|best ai tools|how to use|webinar|podcast|sponsored|keynote|buy now|promo)\b/i;

const FEEDS = [
  { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews" },
  { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/" },
  { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/" },
  { name: "Google News · AI Breach", url: "https://news.google.com/rss/search?q=(OpenAI+OR+Anthropic+OR+Copilot+OR+DeepSeek+OR+ChatGPT)+(breach+OR+leak+OR+vulnerability+OR+CVE+OR+sandbox+escape)&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · AI Jailbreak & Lawsuits", url: "https://news.google.com/rss/search?q=(AI+chatbot+lawsuit+OR+\"prompt+injection\"+OR+\"AI+agent\"+deleted+OR+deepfake+scam+India)&hl=en-IN&gl=IN&ceid=IN:en" }
];

function decodeXml(s = "") {
  return String(s)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function classifyVendor(text) {
  const s = text.toLowerCase();
  if (/openai|chatgpt|\bgpt-|\bo1\b|\bo3\b/.test(s)) return "OpenAI";
  if (/anthropic|claude/.test(s)) return "Anthropic";
  if (/google|gemini|deepmind|big sleep/.test(s)) return "Google";
  if (/microsoft|copilot|bing sydney/.test(s)) return "Microsoft";
  if (/\bmeta\b|llama/.test(s)) return "Meta";
  if (/deepseek/.test(s)) return "DeepSeek";
  if (/\bxai\b|grok/.test(s)) return "xAI";
  if (/mistral/.test(s)) return "Mistral";
  if (/perplexity/.test(s)) return "Perplexity";
  if (/qwen|alibaba/.test(s)) return "Qwen / Alibaba";
  return "Agents & Infra";
}

function classifyTab(text) {
  const s = text.toLowerCase();
  if (/0-day|zero-day|sandbox escape|exploit|autonomous hack|pentest|bug bounty|threat actor|worm|tool poisoning|cve-\d/.test(s)) return "intrusions";
  if (/jailbreak|crescendo|eval|benchmark|alignment faking|scheming|blackmail|reward hack|safety filter|guardrail|fine-tun|poisonedrag|blind spot/.test(s)) return "blindspots";
  if (/lawsuit|sued|marriage|divorce|sycophancy|hallucinat|sanction|court|deepfake|advice|bias|mental|teen|claim/.test(s)) return "human";
  return "breaches";
}

function slugId(title) {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 56);
  return `live-${base || "incident"}`;
}

function parseFeedItems(xml, sourceFallback) {
  const out = [];
  const itemRe = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null) {
    const block = m[1];
    const title = decodeXml((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "");
    const linkMatch = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || block.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const link = decodeXml(linkMatch ? linkMatch[1] : "");
    const desc = decodeXml((block.match(/<(?:description|summary|content)[^>]*>([\s\S]*?)<\/(?:description|summary|content)>/i) || [])[1] || "");
    const dateRaw = decodeXml((block.match(/<(?:pubDate|updated|published)[^>]*>([\s\S]*?)<\/(?:pubDate|updated|published)>/i) || [])[1] || "");
    const srcTag = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || "");
    if (!title || !/^https:\/\//i.test(link)) continue;
    if (PAYWALL_DOMAINS.some((d) => link.toLowerCase().includes(d))) continue;
    const text = `${title} ${desc}`;
    if (!AI_TERMS_RE.test(text) || !FAILURE_TERMS_RE.test(text) || PR_NOISE_RE.test(title)) continue;
    const parsedDate = Date.parse(dateRaw);
    const isoDate = Number.isFinite(parsedDate) ? new Date(parsedDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    const year = Number(isoDate.slice(0, 4)) || new Date().getUTCFullYear();
    const snippet = desc.replace(title, "").trim().slice(0, 220) || "Verified live AI security/failure report from open-access primary feed.";
    out.push({
      id: slugId(title),
      tab: classifyTab(text),
      vendor: classifyVendor(text),
      year,
      date: isoDate,
      severity: /critical|zero-day|0-day|rce|sandbox escape|deleted|wiped|cve-/i.test(text) ? "critical" : "high",
      badge: "Live Auto-Feed",
      verified: false,
      title: title.slice(0, 150),
      whatHappened: snippet + (desc.length > 220 ? "…" : ""),
      whyItBroke: "Flagged automatically by Cipherati's 4×/day AI-failure monitor; read primary source for full root-cause details.",
      takeaway: "Verify patch status, permissions, and human approval gates if your team uses this AI tool.",
      sourceName: srcTag || sourceFallback,
      sourceUrl: link
    });
  }
  return out;
}

export function loadAiFailuresLedger() {
  if (!existsSync(LEDGER_PATH)) return [];
  try {
    const raw = JSON.parse(readFileSync(LEDGER_PATH, "utf8"));
    return Array.isArray(raw.items) ? raw.items : [];
  } catch {
    return [];
  }
}

export async function syncLiveAiFailures({ local = false } = {}) {
  const existing = loadAiFailuresLedger();
  const byId = new Map(existing.map((x) => [x.id, x]));
  const fetched = [];

  if (!local) {
    for (const feed of FEEDS) {
      try {
        const res = await fetch(feed.url, {
          headers: { "User-Agent": "CipheratiBot/1.0 (+https://cipherati.com/ai-failures.html)" },
          signal: AbortSignal.timeout(10000)
        });
        if (!res.ok) continue;
        const xml = await res.text();
        fetched.push(...parseFeedItems(xml, feed.name));
      } catch (e) {
        console.warn(`[AI Failures RSS] Skipped ${feed.name}: ${e.message}`);
      }
    }
    for (const item of fetched) {
      if (!byId.has(item.id)) byId.set(item.id, item);
    }
  }

  const merged = [...byId.values()]
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
    .slice(0, 120);

  const syncedAt = new Date().toISOString();
  mkdirSync(path.dirname(LEDGER_PATH), { recursive: true });
  mkdirSync(path.dirname(LIVE_OUT_PATH), { recursive: true });

  const payload = { syncedAt, schedule: "4× daily (every 6 hours)", count: merged.length, items: merged };
  if (!local || !existsSync(LEDGER_PATH)) {
    writeFileSync(LEDGER_PATH, JSON.stringify(payload, null, 2), "utf8");
  }
  writeFileSync(LIVE_OUT_PATH, JSON.stringify(payload, null, 2), "utf8");
  return payload;
}
