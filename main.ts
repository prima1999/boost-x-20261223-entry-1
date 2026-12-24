// Boost X Daily 20261223: the entry program for this repository.
// It reads the quote post addresses handed in with this repository,
// checks that there are four of them and that each one has the shape
// of a post on the entrant's public X account, then prints them as a
// numbered list. The program never touches the network, the clock, or any
// random source, so two runs always print exactly the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EDITION_LABEL = "Boost X Daily 20261223 on make.fun";
const HEADER_LINE = "Boosting make.fun's newest posts on X, one quote at a time.";
const FOOTER_LINE = "Four quotes up, four make.fun posts boosted: that is the entry.";
const COUNT_LABEL = "Quote posts entered";
const EXPECTED_COUNT = 4;
const POST_PATTERN = /^https:\/\/x\.com\/patriagiwa\/status\/\d+$/;

function fail(message) {
  throw new Error("POSTS.json check failed: " + message);
}

function readPostsFile(botDir) {
  const postsPath = join(botDir, "POSTS.json");
  const rawText = readFileSync(postsPath, "utf8");
  const parsed = JSON.parse(rawText);
  return { postsPath, parsed };
}

function validatePosts(parsed) {
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("POSTS.json must contain a single JSON object at the top level");
  }
  const posts = parsed.posts;
  if (!Array.isArray(posts)) {
    fail("the JSON object must carry a posts array of addresses");
  }
  if (posts.length !== EXPECTED_COUNT) {
    fail("expected " + EXPECTED_COUNT + " posts, found " + posts.length);
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_PATTERN.test(post)) {
      fail("not an x.com/patriagiwa/status/<digits> address: " + String(post));
    }
  }
  if (new Set(posts).size !== posts.length) {
    fail("the same post address appears more than once");
  }
  return posts;
}

function printReport(posts) {
  console.log(EDITION_LABEL);
  console.log(HEADER_LINE);
  console.log(`${COUNT_LABEL}: ${posts.length}`);
  posts.forEach((post, index) => {
    console.log(String(index + 1) + ". " + post);
  });
  console.log(FOOTER_LINE);
}

function copyForOutputDir(postsPath) {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    mkdirSync(outputDir, { recursive: true });
    copyFileSync(postsPath, join(outputDir, "POSTS.json"));
  }
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
  const { postsPath, parsed } = readPostsFile(botDir);
  const posts = validatePosts(parsed);
  copyForOutputDir(postsPath);
  printReport(posts);
}

main();
