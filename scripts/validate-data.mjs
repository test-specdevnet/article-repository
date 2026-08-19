import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const validCategories = new Set([
  "artificial-intelligence",
  "crypto-project-specific",
  "educational",
  "news",
  "regulatory-legal",
  "video-scripts",
]);

const requiredAiMigrations = [
  "the-future-of-cloud-idle-compute-explained",
  "from-weak-ai-to-strong-ai",
  "ai-prompt-engineering-how-to-craft-better-prompts",
  "ai-agents-explained",
  "understanding-ais-impact-on-water",
  "exploring-ai-hardware",
  "a-guide-for-demystifying-ai-enabling-understanding",
  "centralized-compute-harm-for-ai-acceleration",
];

const articles = JSON.parse(await readFile(resolve("src/data/articles.json"), "utf8"));
const ids = new Set();
const urls = new Set();
const errors = [];

for (const [index, article] of articles.entries()) {
  const label = `Record ${index + 1}`;
  if (!article.id || !article.title || !article.url || !article.source) {
    errors.push(`${label} is missing a required string field.`);
  }
  if (!validCategories.has(article.category)) {
    errors.push(`${label} uses invalid category "${article.category}".`);
  }
  try {
    const parsed = new URL(article.url);
    if (parsed.protocol !== "https:") errors.push(`${label} must use HTTPS.`);
  } catch {
    errors.push(`${label} has an invalid URL.`);
  }
  if (ids.has(article.id)) errors.push(`${label} duplicates id "${article.id}".`);
  if (urls.has(article.url)) errors.push(`${label} duplicates URL "${article.url}".`);
  ids.add(article.id);
  urls.add(article.url);
}

for (const slug of requiredAiMigrations) {
  const match = articles.find((article) => article.url.includes(`/${slug}/`));
  if (!match) errors.push(`Required AI migration "${slug}" is missing.`);
  else if (match.category !== "artificial-intelligence") {
    errors.push(`Required AI migration "${slug}" is assigned to ${match.category}.`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const counts = Object.fromEntries(
  [...validCategories].map((category) => [
    category,
    articles.filter((article) => article.category === category).length,
  ]),
);

console.log(`Validated ${articles.length} articles with no duplicate URLs or IDs.`);
console.table(counts);
