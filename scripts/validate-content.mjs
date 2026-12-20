import { loadAllContent } from "../lib/content-parser.mjs";

const result = loadAllContent({
  includeDrafts: true,
  throwOnError: false,
});

const countPublished = (items, field = "status") =>
  items.filter((item) => item[field] === "published").length;

console.log("Content summary:");
console.log(
  `  journalism:     ${countPublished(result.journalism)} published, ${result.journalism.length - countPublished(result.journalism)} draft`,
);
console.log(
  `  personal-brief: ${countPublished(result.personalBrief)} published, ${result.personalBrief.length - countPublished(result.personalBrief)} draft`,
);
console.log(
  `  agp:            ${countPublished(result.agp)} published, ${result.agp.length - countPublished(result.agp)} draft`,
);
console.log(
  `  software:       ${countPublished(result.software, "publishStatus")} published, ${result.software.length - countPublished(result.software, "publishStatus")} draft`,
);

if (result.errors.length > 0) {
  console.error(
    `\nContent validation FAILED (${result.errors.length} issue${result.errors.length === 1 ? "" : "s"}):`,
  );
  for (const err of result.errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("\nContent validation PASSED (0 errors).");
