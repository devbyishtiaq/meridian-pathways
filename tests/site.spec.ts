import { test, expect } from "@playwright/test";

const PAGES = [
  "/", "/study-mbbs-in-china", "/hebei-north-university", "/scholarships",
  "/admission-process", "/student-support", "/free-assessment", "/application",
  "/about", "/contact", "/faqs",
];

test.describe("Pages render", () => {
  for (const path of PAGES) {
    test(`${path} returns 200 with exactly one h1`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }
});

test.describe("Responsive", () => {
  for (const width of [320, 390]) {
    for (const path of PAGES) {
      test(`${path} has no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const scrollWidth = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );
        expect(scrollWidth, `page scrolls horizontally at ${width}px`)
          .toBeLessThanOrEqual(width + 1);
      });
    }
  }
});

test.describe("Accessibility", () => {
  for (const path of PAGES) {
    test(`${path} has valid heading order and labelled controls`, async ({ page }) => {
      await page.goto(path);

      const problems = await page.evaluate(() => {
        const found: string[] = [];

        let prev = 0;
        for (const h of document.querySelectorAll("h1,h2,h3,h4")) {
          const level = Number(h.tagName[1]);
          if (prev && level > prev + 1) {
            found.push(`heading skip h${prev}→h${level}`);
          }
          prev = level;
        }

        for (const el of document.querySelectorAll("a, button")) {
          const name =
            (el.textContent || "").trim() || el.getAttribute("aria-label") || "";
          if (!name) found.push(`${el.tagName.toLowerCase()} with no accessible name`);
        }

        const controls = document.querySelectorAll(
          "input:not([type=hidden]), select, textarea",
        );
        for (const el of controls) {
          const labelled =
            (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) ||
            el.getAttribute("aria-label") ||
            el.closest("label");
          if (!labelled) found.push(`unlabelled control #${el.id || "(no id)"}`);
        }

        for (const img of document.querySelectorAll("img")) {
          if (!img.hasAttribute("alt")) found.push("img without alt");
        }

        // Two <label for> pointing at the same control means one of them is
        // mislabelling it. This is how a group question ends up attached to a
        // single radio button instead of the radiogroup.
        const seen = new Map<string, number>();
        for (const label of document.querySelectorAll("label[for]")) {
          const target = label.getAttribute("for")!;
          seen.set(target, (seen.get(target) ?? 0) + 1);
        }
        for (const [target, count] of seen) {
          if (count > 1) found.push(`${count} labels point at #${target}`);
        }

        return found;
      });

      expect(problems).toEqual([]);
    });
  }

  test("primary CTA shows a visible focus indicator", async ({ page }) => {
    await page.goto("/");
    // The header CTA is hidden below `sm`, so pick a link that is actually visible.
    await page
      .locator('a[href="/free-assessment"]:visible')
      .first()
      .focus();
    const hasIndicator = await page.evaluate(() => {
      const s = getComputedStyle(document.activeElement!);
      return s.boxShadow !== "none" || s.outlineStyle !== "none";
    });
    expect(hasIndicator, "focused element must be visibly indicated").toBe(true);
  });
});

test.describe("Navigation", () => {
  test("mobile menu opens and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator('[data-slot="sheet-trigger"]').click();
    await page.getByRole("link", { name: "Scholarships" }).click();
    await expect(page).toHaveURL(/\/scholarships$/);
  });

  test("unknown route renders the 404 page", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /find that page/i })).toBeVisible();
  });
});

test.describe("SEO and funnel integrity", () => {
  test("sitemap lists public pages but not the application form", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/free-assessment", "/hebei-north-university", "/faqs"]) {
      expect(xml).toContain(path);
    }
    // The application form follows counselling — it must not be a landing page.
    expect(xml).not.toContain("/application");
  });

  test("robots disallows the application form and API", async ({ request }) => {
    const txt = await (await request.get("/robots.txt")).text();
    expect(txt).toContain("/application");
    expect(txt).toContain("/api");
  });

  test("application form is noindex", async ({ page }) => {
    await page.goto("/application");
    const robots = await page
      .locator('meta[name="robots"]')
      .getAttribute("content");
    expect(robots).toContain("noindex");
  });
});

test.describe("Contact details", () => {
  test("all channels point at the correct targets", async ({ page }) => {
    await page.goto("/contact");
    const hrefs = await page.locator("a").evaluateAll((els) =>
      els.map((e) => (e as HTMLAnchorElement).href),
    );
    for (const expected of [
      "wa.me/8619030236020",
      "mailto:meridianpathwaysofficial@gmail.com",
      "instagram.com/meridianpathwaysofficial",
      "facebook.com/meridianpathwaysofficial",
    ]) {
      expect(hrefs.some((h) => h.includes(expected)), `missing ${expected}`).toBe(true);
    }
  });
});
