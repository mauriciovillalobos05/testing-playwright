import { test, expect } from "@playwright/test";

test.describe("TodoMVC – Comprehensive Playwright Features", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
  });

  // TEST 1: test.slow(), Soft Assertions, & Input Actions
  test("1 · Should add a new todo item", async ({ page }) => {
    test.slow(); 

    const newTodoInput = page.getByPlaceholder("What needs to be done?");
    
    await expect.soft(newTodoInput).toBeVisible();

    await newTodoInput.fill("Learn Playwright Locators");
    await newTodoInput.press("Enter");
 
    const todoTitle = page.getByTestId("todo-title");
    await expect(todoTitle).toHaveText("Learn Playwright Locators");
  });

  // TEST 2: Negative Assertions & Checkbox Actions
  test("2 · Should toggle all todos as completed", async ({ page }) => {
    const newTodoInput = page.getByPlaceholder("What needs to be done?");
    await newTodoInput.fill("Task 1");
    await newTodoInput.press("Enter");
    await newTodoInput.fill("Task 2");
    await newTodoInput.press("Enter");

    const toggleAllCheckbox = page.getByLabel("Mark all as complete");

    await toggleAllCheckbox.check();
    
    const itemsLeftText = page.getByText("0 items left");
    await expect(itemsLeftText).toBeVisible();

    await toggleAllCheckbox.uncheck();

    await expect(itemsLeftText).not.toBeVisible();
  });

  // TEST 3: test.fixme() & Non-retrying Assertions
  test("3 · Should filter completed items (Marked as FIXME)", async ({ page }) => {
    test.fixme(true, "Aborting: The filter logic is currently undergoing a rewrite.");

    await page.getByPlaceholder("What needs to be done?").fill("Task");
    await page.getByPlaceholder("What needs to be done?").press("Enter");
    await page.getByLabel("Mark all as complete").check();

    await page.getByRole("link", { name: "Completed" }).click();

    const url = page.url();
    expect(url.includes("completed")).toBe(true); 
  });

  // TEST 4: test.fail(), getByAltText, & getByTitle
  test("4 · Should intentionally fail looking for images/tooltips", async ({ page }) => {
    test.fail(true, "TodoMVC does not contain images or title tooltips by default.");

    const missingImage = page.getByAltText("TodoMVC Logo");
    
    const missingTooltip = page.getByTitle("Help documentation");

    await expect(missingImage).toBeVisible({ timeout: 2000 });
    await expect(missingTooltip).toBeVisible({ timeout: 2000 });
  });

  // TEST 5: Hover, Clear, and Complex Assertions
  test("5 · Should edit a todo item by hovering and clearing", async ({ page }) => {
    const newTodoInput = page.getByPlaceholder("What needs to be done?");
    await newTodoInput.fill("Wrong Task Name");
    await newTodoInput.press("Enter");

    const todoItem = page.getByTestId("todo-title");
    
    await todoItem.hover();

    await todoItem.dblclick();

    const editInput = page.locator(".edit");

    await editInput.clear();
    
    await editInput.fill("Corrected Task Name");
    await editInput.press("Enter");

    await expect(page.getByTestId("todo-title")).toHaveText("Corrected Task Name");
    
    const todoCount = await page.getByTestId("todo-title").count();
    expect(todoCount).toEqual(1);
  });
});