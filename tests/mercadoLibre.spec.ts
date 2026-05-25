import { test, expect } from "@playwright/test";
 
test.describe("MercadoLibre – 7 Playwright locator strategies", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.mercadolibre.com.mx");
    
    // Wait for the banner to ensure the DOM is hydrated.
    await expect(page.getByRole("banner")).toBeVisible({ timeout: 15_000 });
  });
 
  // 1. getByRole
    test("1 · getByRole – navigation links", async ({ page }) => {
        const categoriesLink = page.getByRole('button', { name: 'Categorías' }).first();
        await expect(categoriesLink).toBeVisible();
    });
 
  // 2. getByLabel
  test("2 · getByLabel – search input associated with its label", async ({ page }) => {

    const searchInput = page.getByLabel(/ingresa lo que/i);
    await expect(searchInput).toBeVisible();
 
    await searchInput.fill("iPhone 15");
    await expect(searchInput).toHaveValue("iPhone 15");
  });
 
  // 3. getByText
    test("3 · getByText – static site text", async ({ page }) => {
        const copyrightText = page.getByText(/copyright/i).first();
        await expect(copyrightText).toBeVisible();
    });
 
  // 4. getByPlaceholder 
  test("4 · getByPlaceholder – search box placeholder text", async ({ page }) => {
    const searchBox = page.getByPlaceholder(/buscar productos/i);
    await expect(searchBox).toBeVisible();
  });
 
  // 5. getByAltText
  test("5 · getByAltText – homepage images", async ({ page }) => {
    const promoImage = page.getByAltText(/mercado ?libre|promoción|oferta/i).first();
    
    await expect(promoImage).toBeAttached();
  });
 
  // 6. getByTitle
  test("6 · getByTitle – elements with tooltips", async ({ page }) => {
    const elementWithTitle = page.getByTitle(/carrito|mercado libre/i).first();
    await expect(elementWithTitle).toBeVisible();
  });
 
  test("7 · getByTestId – header and search components", async ({ page }) => {
    const picture = page.getByTestId("action:customize-button");
    await expect(picture).toBeVisible(); 
  });
});