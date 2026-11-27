import { test, expect } from "@playwright/test";

test.use({ colorScheme: "dark" });

test("project search shortcuts, filtering, and sticky category offsets work", async ({ page }) => {
  await page.goto("/projects");
  const search = page.getByRole("textbox", { name: "Search projects" });
  await page.keyboard.press("/");
  await expect(search).toBeFocused();
  await search.fill("no-such-project-12345");
  await expect(page.getByText("no matches", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(search).not.toBeFocused();
  await search.fill("");

  const categories = page.getByRole("navigation", { name: "Project categories" });
  const lastCategory = categories.getByRole("button").last();
  const categoryName = (await lastCategory.innerText()).replace(/^#\s*/, "").replace(/\s*\d+$/, "").trim();
  await lastCategory.click();
  const section = page.getByRole("region", { name: categoryName, exact: true });
  await expect.poll(async () => {
    const box = await section.boundingBox();
    const nav = await categories.boundingBox();
    return Math.abs((box?.y ?? 0) - ((nav?.y ?? 0) + (nav?.height ?? 0) + 16));
  }).toBeLessThan(3);
  const header = page.locator("header.sticky");
  expect((await header.boundingBox())?.y).toBe(0);
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("menu closes with Escape, outside taps, navigation, and breakpoint changes", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Toggle menu" });
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await toggle.click();
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();

    await toggle.click();
    await page.locator("h1").tap();
    await expect(menu).toBeHidden();

    await toggle.click();
    await menu.getByRole("link", { name: "/projects", exact: true }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(menu).toBeHidden();

    await toggle.click();
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
  });

  test("touch pointer movement does not tilt a card or hide the native cursor", async ({ page }) => {
    await page.goto("/projects");
    const card = page.locator("[class*='preserve-3d']").first();
    const before = await card.evaluate((el) => getComputedStyle(el).transform);
    await card.dispatchEvent("pointermove", { pointerType: "touch", clientX: 150, clientY: 500 });
    await expect(card).toHaveCSS("transform", before);
    await expect(page.locator("html")).not.toHaveClass(/custom-cursor/);
  });
});

test("theme switches persist and recover when view transitions throw or reject", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.evaluate(() => {
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: () => { throw new Error("Transition unavailable"); },
    });
  });
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme-switching");

  await page.evaluate(() => {
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: (commit: () => void) => {
        commit();
        return { ready: Promise.reject(new Error("Skipped")), finished: Promise.reject(new Error("Aborted")) };
      },
    });
  });
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme-switching");
  expect(errors).toEqual([]);
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
});

test("normal theme wipes settle and remain usable across repeated switches", async ({ page }) => {
  await page.goto("/");
  for (const next of ["light", "dark", "light"]) {
    await page.getByRole("button", { name: `Switch to ${next} mode` }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", next);
    await expect(page.locator("html")).not.toHaveAttribute("data-theme-switching");
  }
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("reduced motion shows complete text, disables tilt, and redraws the static canvas on theme changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("h1").getByText("Md", { exact: true })).toHaveCSS("opacity", "1");
  const log = page.getByRole("log");
  await expect(log).toContainText("python");
  const canvas = page.locator("canvas");
  const before = await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL())).not.toBe(before);
  await expect(page.locator("html")).not.toHaveAttribute("data-theme-switching");
  await expect(page.locator("html")).not.toHaveClass(/custom-cursor/);

  await page.goto("/projects");
  const card = page.locator("[class*='preserve-3d']").first();
  const transform = await card.evaluate((el) => getComputedStyle(el).transform);
  await card.dispatchEvent("pointermove", { pointerType: "mouse", clientX: 100, clientY: 100 });
  await expect(card).toHaveCSS("transform", transform);
});

test("changing motion preferences restores the native cursor immediately", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
  await page.mouse.move(200, 200);
  await expect(page.locator("html")).toHaveClass(/custom-cursor/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/custom-cursor/);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.mouse.move(210, 210);
  await expect(page.locator("html")).toHaveClass(/custom-cursor/);
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(page.locator("html")).not.toHaveClass(/custom-cursor/);
});

const image = { name: "leaf.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jY1kAAAAASUVORK5CYII=", "base64") };

test("invalid uploads discard the previous file and clearing allows reselection", async ({ page }) => {
  await page.goto("/demos");
  const input = page.locator("input[type='file']");
  const run = page.getByRole("button", { name: "run model", exact: true });
  await input.setInputFiles(image);
  await expect(run).toBeEnabled();
  await input.setInputFiles({ name: "invalid.txt", mimeType: "text/plain", buffer: Buffer.from("invalid") });
  await expect(page.locator("main").getByRole("alert")).toHaveText("Please choose a JPEG, PNG, or WebP image.");
  await expect(run).toBeDisabled();
  await expect(page.getByAltText("Selected leaf preview")).toBeHidden();
  await input.setInputFiles(image);
  await page.getByRole("button", { name: "clear", exact: true }).click();
  await expect(run).toBeDisabled();
  await input.setInputFiles(image);
  await expect(run).toBeEnabled();
});

test("an old inference response cannot replace a newly selected image", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  let started!: () => void;
  const requested = new Promise<void>((resolve) => { started = resolve; });
  await page.route("**/api/demos/plant-disease", async (route) => {
    started();
    await pending;
    await route.fulfill({ json: { label: "Stale result", confidence: 0.9, top_k: [], model: "test" } });
  });
  await page.goto("/demos");
  const input = page.locator("input[type='file']");
  await input.setInputFiles(image);
  await page.getByRole("button", { name: "run model", exact: true }).click();
  await requested;
  await input.setInputFiles({ ...image, name: "new-leaf.png" });
  const response = page.waitForResponse("**/api/demos/plant-disease");
  release();
  await response;
  await expect(page.getByText("Stale result")).toBeHidden();
  await expect(page.getByRole("button", { name: "run model", exact: true })).toBeEnabled();
});
