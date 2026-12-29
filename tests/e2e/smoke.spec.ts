import { test, expect } from "@playwright/test";

test.describe("public portfolio", () => {
  test("home renders and links to the recruiter view and work", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/recruiter"]:visible').first()).toBeVisible();
    const workLink = page.locator('a[href="/projects"]:visible').first();
    await expect(workLink).toBeVisible();
  });

  test("Spanish route uses localized path segments", async ({ page }) => {
    await page.goto("/es");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator('a[href="/es/proyectos"]:visible').first()).toBeVisible();
  });

  test("iframe demo loads only after the button is pressed", async ({ page }) => {
    await page.goto("/projects/one4-dev");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: /launch live demo/i }).click();
    const frame = page.locator("iframe");
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute("src", /one4\.dev/);
    await expect(frame).toHaveAttribute("sandbox", /allow-scripts/);
  });

  test("blog playground is sandboxed and loads on demand", async ({ page }) => {
    await page.goto("/blog/embedding-a-live-code-playground-without-slowing-down-the-page");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: /run example/i }).click();
    const frame = page.locator("iframe");
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute("sandbox", "allow-scripts");
    const playground = page.frameLocator("iframe");
    await expect(playground.getByRole("button", { name: "Run check" })).toBeVisible();
    await playground.getByRole("button", { name: "Run check" }).click();
    await expect(playground.locator("#out")).toContainText("Matches:");
  });

  test("recruiter view is noindex and offers downloads", async ({ page }) => {
    await page.goto("/recruiter");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('a[href="/api/resume/en"]').first()).toBeVisible();
    await expect(page.locator('a[href="/api/resume/es"]').first()).toBeVisible();
  });

  test("admin is protected when OAuth is not configured", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.locator("h1")).toContainText(/Connect GitHub sign-in|Sign in to edit/);
  });
});

test.describe("exports", () => {
  test("resume PDF is generated and downloadable", async ({ request }) => {
    const response = await request.get("/api/resume/en");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 4).toString()).toBe("%PDF");
  });

  test("skill matrix CSV is generated in Spanish", async ({ request }) => {
    const response = await request.get("/api/skills/export?locale=es");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/csv");
    const text = await response.text();
    expect(text).toContain("Habilidad,Categoría,Evidencia");
  });
});
