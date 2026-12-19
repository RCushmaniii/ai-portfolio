import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const { projects } = JSON.parse(
  readFileSync("content/portfolio.json", "utf-8"),
) as {
  projects: {
    repo_name: string;
    thumbnail: string;
    hero_images: { src: string }[];
  }[];
};

// CushLabs Sticker Gen showed no images because the sync dropped their paths.
test("every project has a thumbnail and at least one screenshot", () => {
  const missing = projects
    .filter((p) => !p.thumbnail || p.hero_images.length === 0)
    .map((p) => p.repo_name);
  expect(missing).toEqual([]);
});
