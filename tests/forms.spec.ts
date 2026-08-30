import { test, expect } from "@playwright/test";
import path from "node:path";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

/**
 * The two forms are the funnel. A silent failure here means a lost student,
 * so both are driven through the real UI rather than by calling the API.
 */

const sampleDoc = path.join(tmpdir(), "meridian-test-doc.txt");
test.beforeAll(() => writeFileSync(sampleDoc, "test document"));

test.describe("Free Assessment", () => {
  test("blocks an empty submission and never posts it", async ({ page }) => {
    let posted = false;
    page.on("request", (r) => {
      if (r.url().includes("/api/leads")) posted = true;
    });

    await page.goto("/free-assessment");
    await page.getByRole("button", { name: /submit my free assessment/i }).click();

    await expect(page.getByRole("alert").first()).toBeVisible();
    expect(await page.getByRole("alert").count()).toBeGreaterThan(4);
    expect(posted, "invalid form must not reach the API").toBe(false);
  });

  test("shows a field-level error on blur, not while typing", async ({ page }) => {
    await page.goto("/free-assessment");
    const email = page.locator("#email");

    await email.fill("not-an-email");
    // Still focused — no error yet.
    await expect(page.locator("#email-error")).toHaveCount(0);

    await email.blur();
    await expect(page.locator("#email-error")).toContainText(/valid email/i);
  });

  test("submits a complete profile and confirms receipt", async ({ page }) => {
    await page.goto("/free-assessment");

    await page.locator("#fullName").fill("Ayesha Khan");
    await page.locator("#whatsapp").fill("+92 300 1234567");
    await page.locator("#email").fill("ayesha@example.com");
    await page.locator("#city").fill("Lahore");
    await page.locator("#matricPercentage").fill("84");
    await page.locator("#fscPercentage").fill("79");
    await page.locator("#mdcatScore").fill("168");
    await page.locator("#completionYear").fill("2025");
    await page.locator('label[for="hasPassport-yes"]').click();
    await page.locator('label[for="previousApplication-no"]').click();
    await page.locator("#preferredIntake").selectOption("Next available intake");
    await page.locator("#budget").selectOption("Not sure — need guidance");
    await page.locator("#fscCertificate").setInputFiles(sampleDoc);
    await page.locator("#consent").check();

    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/leads")),
      page.getByRole("button", { name: /submit my free assessment/i }).click(),
    ]);

    expect(response.status()).toBe(200);
    await expect(page.getByText("Thank you.")).toBeVisible();
    await expect(
      page.getByText(/admissions team will review your profile/i),
    ).toBeVisible();
  });
});

test.describe("Application Form", () => {
  test("blocks an empty submission", async ({ page }) => {
    await page.goto("/application");
    await page.getByRole("button", { name: /submit application/i }).click();
    expect(await page.getByRole("alert").count()).toBeGreaterThan(4);
  });

  test("submits a complete application and confirms receipt", async ({ page }) => {
    await page.goto("/application");

    const fields: Record<string, string> = {
      legalName: "Ayesha Khan",
      guardianName: "Imran Khan",
      dateOfBirth: "2005-01-15",
      nationality: "Pakistani",
      passportNumber: "AB1234567",
      passportExpiry: "2032-01-15",
      whatsapp: "+92 300 1234567",
      email: "ayesha@example.com",
      city: "Lahore",
      address: "12 Example Road, Gulberg III, Lahore",
      matricBoard: "BISE Lahore",
      matricPercentage: "84",
      fscBoard: "BISE Lahore",
      fscPercentage: "79",
      completionYear: "2025",
      mdcatScore: "168",
      emergencyName: "Imran Khan",
      emergencyRelation: "Father",
      emergencyPhone: "+92 301 7654321",
    };
    for (const [id, value] of Object.entries(fields)) {
      await page.locator(`#${id}`).fill(value);
    }
    await page.locator("#intake").selectOption("Next available intake");
    await page.locator("#passportScan").setInputFiles(sampleDoc);
    await page.locator("#declaration").check();

    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/leads")),
      page.getByRole("button", { name: /submit application/i }).click(),
    ]);

    expect(response.status()).toBe(200);
    await expect(page.getByText("Application received.")).toBeVisible();
  });
});
