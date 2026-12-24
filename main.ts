import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

if (!isRecord(data) || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = data.posts.filter(
  (post): post is string => typeof post === "string" && post.startsWith("https://x.com/"),
);

if (posts.length !== data.posts.length) {
  throw new Error("every post entry must be an x.com URL string");
}

const lines = ["Boost X Daily 20261223: four quote posts boosting make.fun's newest posts"];
posts.forEach((post, index) => {
  lines.push(`${index + 1}. ${post}`);
});
lines.push(`total: ${posts.length} quote posts by @patriagiwa, each quoted post liked`);
lines.push("every quote carries the live play code; posts stay public until 8 Jan 2027 results");

console.log(lines.join("\n"));
