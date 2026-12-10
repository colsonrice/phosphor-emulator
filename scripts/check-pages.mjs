/// Checks the editorial pages without building anything:
///
///   node scripts/check-pages.mjs [filter]
///
/// `filter` narrows the report to pages whose path contains it. A link to a
/// page that does not exist yet is reported as pending and does not fail
/// the check, so a page can be written before the page it points at. The
/// build (scripts/build-pages.mjs) is strict about the same thing.

import { loadAllPages, staticPaths } from "./lib/pages/load.mjs";
import { validatePages, wordCount } from "./lib/pages/validate.mjs";

const filter = process.argv[2] ?? "";
const pages = await loadAllPages();
const errors = validatePages(pages, { staticPaths, editorial: (page) => page.editorial })
  .filter((error) => error.split(":")[0].includes(filter));
const pending = errors.filter((error) => error.includes("which is not a page"));
const real = errors.filter((error) => !pending.includes(error));

for (const page of pages.filter((candidate) => candidate.editorial && candidate.path.includes(filter))) {
  console.log(`${String(wordCount(page)).padStart(5)} words  ${String(page.title.length).padStart(2)}/${String(page.description.length).padStart(3)}  ${page.path}`);
}
if (pending.length) console.log(`\nPending links (fine if the target is a planned page):\n  ${pending.join("\n  ")}`);
if (real.length) {
  console.log(`\n${real.length} problem(s):\n  ${real.join("\n  ")}`);
  process.exit(1);
}
console.log("\nNo problems.");
