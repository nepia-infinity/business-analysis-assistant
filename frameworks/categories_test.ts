import { frameworkDefinitions, frameworks } from "./index.ts";
import {
  frameworkCategories,
  getFrameworkCategory,
  getFrameworkChoice,
} from "./categories.ts";

const assertEquals = (actual: unknown, expected: unknown): void => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
};

Deno.test("all categorized frameworks have an analysis definition", () => {
  for (const category of frameworkCategories) {
    for (const framework of category.frameworks) {
      if (!frameworkDefinitions[framework.value]) {
        throw new Error(`Missing framework definition: ${framework.value}`);
      }
    }
  }
});

Deno.test("getFrameworkChoice returns the first choice for a category", () => {
  assertEquals(
    getFrameworkChoice("resources-organization").value,
    "vrio",
  );
});

Deno.test("getFrameworkChoice keeps a choice in the selected category", () => {
  assertEquals(
    getFrameworkChoice("resources-organization", "7s").value,
    "7s",
  );
});

Deno.test("getFrameworkCategory rejects an unsupported category", () => {
  let errorMessage = "";

  try {
    getFrameworkCategory("unknown");
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  assertEquals(
    errorMessage,
    "Unsupported framework category: unknown",
  );
});

Deno.test("each framework is categorized once and has unique perspectives", () => {
  const categorized = frameworkCategories.flatMap((category) =>
    category.frameworks.map((framework) => framework.value)
  );
  assertEquals(new Set(categorized).size, frameworks.length);
  assertEquals(categorized.length, frameworks.length);
  assertEquals(new Set(frameworks.map(({ id }) => id)).size, frameworks.length);
  for (const framework of frameworks) {
    assertEquals(
      new Set(framework.perspectives.map(({ key }) => key)).size,
      framework.perspectives.length,
    );
  }
});
