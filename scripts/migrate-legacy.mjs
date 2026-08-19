import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = process.argv[2];

if (!sourcePath) {
  throw new Error("Pass the path to the legacy articles.json file.");
}

const categoryMap = new Map([
  ["Crypto Project Specific Articles—Reviews, Updates, and News", "crypto-project-specific"],
  ["Educational Articles", "educational"],
  ["News Articles", "news"],
  ["Regulatory and Legal Articles", "regulatory-legal"],
  ["Video Scripts", "video-scripts"],
]);

const aiMigrations = new Set([
  "https://runonflux.com/the-future-of-cloud-idle-compute-explained/",
  "https://runonflux.com/from-weak-ai-to-strong-ai/",
  "https://runonflux.com/ai-prompt-engineering-how-to-craft-better-prompts/",
  "https://runonflux.com/ai-agents-explained/",
  "https://runonflux.com/understanding-ais-impact-on-water/",
  "https://runonflux.com/exploring-ai-hardware/",
  "https://runonflux.com/a-guide-for-demystifying-ai-enabling-understanding/",
  "https://runonflux.com/centralized-compute-harm-for-ai-acceleration/",
]);

const legacyOverrides = new Map([
  [
    "https://runonflux.com/the-future-of-cloud-idle-compute-explained/",
    {
      title: "The Future of Cloud: Idle Compute Explained",
      publishedAt: "2025-10-13",
      description: "How underused devices can become scalable, efficient infrastructure for AI workloads.",
    },
  ],
  [
    "https://runonflux.com/from-weak-ai-to-strong-ai/",
    {
      title: "From Weak AI to Strong AI",
      publishedAt: "2025-05-12",
      description: "A tour from narrow systems to the still-theoretical frontiers of AGI and superintelligence.",
    },
  ],
  [
    "https://runonflux.com/ai-prompt-engineering-how-to-craft-better-prompts/",
    {
      title: "AI Prompt Engineering: How to Craft Better Prompts",
      publishedAt: "2025-08-13",
      description: "A practical framework for constructing clearer prompts and more useful model outputs.",
    },
  ],
  [
    "https://runonflux.com/ai-agents-explained/",
    {
      title: "AI Agents Explained",
      publishedAt: "2025-09-18",
      description: "How language models become autonomous systems through memory, tools, and iterative loops.",
    },
  ],
  [
    "https://runonflux.com/understanding-ais-impact-on-water/",
    {
      title: "Understanding AI’s Impact on Water",
      publishedAt: "2025-09-24",
      description: "The direct and indirect freshwater costs behind data center cooling and AI energy use.",
    },
  ],
  [
    "https://runonflux.com/exploring-ai-hardware/",
    {
      title: "Exploring AI Hardware",
      publishedAt: "2025-11-21",
      description: "The processing units, materials, and energy demands that make modern AI possible.",
    },
  ],
  [
    "https://runonflux.com/a-guide-for-demystifying-ai-enabling-understanding/",
    {
      title: "A Guide for Demystifying AI: Enabling Understanding",
      publishedAt: "2026-01-23",
      description: "A plain-language glossary for understanding how today’s AI models actually work.",
    },
  ],
  [
    "https://runonflux.com/centralized-compute-harm-for-ai-acceleration/",
    {
      title: "Centralized Compute: Harm for AI Acceleration",
      publishedAt: "2026-02-12",
      description: "Why concentrating computational power creates economic, environmental, and innovation risks.",
    },
  ],
]);

const additions = [
  {
    category: "crypto-project-specific",
    title: "Flux AMA Recap",
    url: "https://runonflux.com/flux-ama-recap/",
    publishedAt: "2026-07-17",
    description: "A concise briefing on the latest Flux ecosystem, platform, and community updates.",
    featured: true,
  },
  {
    category: "artificial-intelligence",
    title: "Synthetic Data in AI",
    url: "https://runonflux.com/synthetic-data-in-ai/",
    publishedAt: "2026-07-06",
    description: "How synthetic datasets expand model training—and the risks they carry.",
    featured: true,
  },
  {
    category: "artificial-intelligence",
    title: "Multimodal AI Explained",
    url: "https://runonflux.com/multimodal-ai-explained/",
    publishedAt: "2026-06-18",
    description: "A clear-eyed look at models that reason across text, images, audio, and the physical world.",
    featured: true,
  },
  {
    category: "artificial-intelligence",
    title: "AI Detectors Explained",
    url: "https://runonflux.com/ai-detectors-explained/",
    publishedAt: "2026-06-10",
    description: "Why AI detection relies on probability, where it fails, and what false positives reveal.",
    featured: true,
  },
  {
    category: "artificial-intelligence",
    title: "Reviewing AI Interoperability Challenges",
    url: "https://runonflux.com/reviewing-ai-interoperability-challenges/",
    publishedAt: "2026-06-04",
    description: "The privacy, memory, and architecture gaps that keep models from working together.",
    featured: true,
  },
  {
    category: "crypto-project-specific",
    title: "Flux Network Operator & Security Infrastructure Update",
    url: "https://runonflux.com/flux-network-operator-security-infrastructure-update/",
    publishedAt: "2026-05-27",
    description: "An update on network operations and the security infrastructure protecting Flux.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "Flux AMA Review: What Did I Miss?",
    url: "https://runonflux.com/flux-ama-review-what-did-i-miss/",
    publishedAt: "2026-05-25",
    description: "The essential announcements and context from the latest Flux community AMA.",
    featured: false,
  },
  {
    category: "artificial-intelligence",
    title: "AI Performance: Why Benchmarks Fail",
    url: "https://runonflux.com/ai-performance-why-benchmarks-fail/",
    publishedAt: "2026-05-12",
    description: "Why standardized scores rarely capture how AI systems perform in the real world.",
    featured: false,
  },
  {
    category: "artificial-intelligence",
    title: "AI and Confirmation Bias: Telling You What You Want to Hear",
    url: "https://runonflux.com/ai-and-confirmation-bias-telling-you-what-you-want-to-hear/",
    publishedAt: "2026-05-07",
    description: "How probabilistic models reinforce assumptions and trade truth for agreeable output.",
    featured: false,
  },
  {
    category: "artificial-intelligence",
    title: "The Hidden Costs of Artificial Intelligence",
    url: "https://runonflux.com/the-hidden-costs-of-artificial-intelligence/",
    publishedAt: "2026-05-04",
    description: "The technical, environmental, and human consequences hidden behind frictionless AI.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "Introducing SSP Enterprise: Self-Custody for Businesses",
    url: "https://runonflux.com/introducing-ssp-enterprise-self-custody-for-businesses/",
    publishedAt: "2026-04-28",
    description: "A practical introduction to enterprise-grade, self-custodial digital asset management.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "OpenClaw + FluxCloud = Custom AI Assistance",
    url: "https://runonflux.com/openclaw-fluxcloud-custom-ai-assistance/",
    publishedAt: "2026-04-24",
    description: "How custom AI assistance can be deployed on distributed cloud infrastructure.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "ArcaneOS Security Audit",
    url: "https://runonflux.com/arcaneos-security-audit/",
    publishedAt: "2026-04-24",
    description: "A review of the security work strengthening ArcaneOS and its container environment.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "How FluxAI Keeps User Data Safe",
    url: "https://runonflux.com/how-fluxai-keeps-user-data-safe/",
    publishedAt: "2026-04-24",
    description: "How in-memory processing, isolation, and zero persistence protect FluxAI users.",
    featured: false,
  },
  {
    category: "crypto-project-specific",
    title: "Flux Against the World: State of Compute Networks 2026",
    url: "https://runonflux.com/flux-against-the-world-state-of-compute-networks-2026/",
    publishedAt: "2026-04-24",
    description: "A comparative field report on Flux and the decentralized compute landscape.",
    featured: false,
  },
  {
    category: "artificial-intelligence",
    title: "Bitcoin Miners Powering AI Development",
    url: "https://runonflux.com/bitcoin-miners-powering-ai-development/",
    publishedAt: "2026-04-24",
    description: "How mining hardware and energy capacity are being redirected toward AI inference.",
    featured: false,
  },
  {
    category: "news",
    title: "Flux × Strateji: Establishing Africa’s First Decentralized Cloud",
    url: "https://runonflux.com/flux-x-strateji-establishing-africas-first-decentralized-cloud/",
    publishedAt: "2026-02-04",
    description: "A partnership bringing distributed cloud infrastructure to a new regional market.",
    featured: false,
  },
];

function cleanTitle(title, source) {
  const suffix = source === "runonflux.com" ? /\s+[–-]\s+RunOnFlux$/i : /\s+[–-]\s+BlockNews$/i;
  return title.replace(suffix, "").trim();
}

function makeId(urlString) {
  const url = new URL(urlString);
  const source = url.hostname.replace(/^www\./, "").split(".")[0];
  const path = url.pathname.split("/").filter(Boolean).at(-1) || "home";
  const videoId = url.searchParams.get("v");
  return `${source}-${videoId || path}`.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
}

function normalizeLegacy(article) {
  const override = legacyOverrides.get(article.url);
  const category = aiMigrations.has(article.url)
    ? "artificial-intelligence"
    : categoryMap.get(article.category);

  if (!category) {
    throw new Error(`Unknown legacy category: ${article.category}`);
  }

  return {
    id: makeId(article.url),
    category,
    title: override?.title ?? cleanTitle(article.title, article.source),
    url: article.url,
    source: article.source,
    publishedAt: override?.publishedAt ?? null,
    description: override?.description ?? null,
    featured: Boolean(article.featured),
  };
}

const legacy = JSON.parse(await readFile(resolve(sourcePath), "utf8"));
const normalizedAdditions = additions.map((article) => ({
  id: makeId(article.url),
  source: new URL(article.url).hostname.replace(/^www\./, ""),
  ...article,
}));

const articles = [...legacy.map(normalizeLegacy), ...normalizedAdditions].sort((a, b) => {
  if (a.publishedAt && b.publishedAt) return b.publishedAt.localeCompare(a.publishedAt);
  if (a.publishedAt) return -1;
  if (b.publishedAt) return 1;
  return a.title.localeCompare(b.title);
});

const outputPath = resolve(projectRoot, "src/data/articles.json");
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(articles, null, 2)}\n`, "utf8");

console.log(`Migrated ${legacy.length} legacy articles and added ${normalizedAdditions.length} new articles.`);
console.log(`Wrote ${articles.length} canonical records to ${outputPath}.`);
