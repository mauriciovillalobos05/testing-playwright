import { test, expect } from "@playwright/test";

interface ITest {
  email: string;
  password: string;
}

const mockArray: ITest[] = [
  { email: "wgsainzl", password: "Alice" },
  { email: "wgsainzl", password: "Bob" },
  { email: "wgsainzl", password: "Charly" },
];

test.describe("GitHub Login Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://github.com/");
    await page.getByRole("link", { name: "Sign in" }).click();
  });

  mockArray.forEach(({ email, password }) => {
    test(`testing with ${password}`, async ({ page }) => {
      await page
        .getByRole("textbox", { name: "Username or email address" })
        .fill(email);
      await page
        .getByRole("textbox", { name: "Password" })
        .fill(password);
      await page.getByRole("button", { name: "Sign in" }).click();
      await expect(
        page.getByText("Incorrect username or password.")
      ).toBeVisible();
    });
  });
});