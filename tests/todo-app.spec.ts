import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});

const TODO_ITEMS = [
  'buy some cheese',
  'feed the cat',
  'book a doctors appointment'
];

test.describe('TodoMVC app', () => {
    test('should add an item', {
        tag: '@add'
    }, async ({page}) =>{
        // create a new todo locator
        const newTodo = page.getByPlaceholder('What needs to be done?');

        // Create 1st todo.
        await newTodo.fill(TODO_ITEMS[0]);
        await newTodo.press('Enter');

        // Make sure the list only has one todo item.
        await expect(page.getByTestId('todo-title')).toHaveText([
            TODO_ITEMS[0]
        ]);
    })

    test('should clear text input field when an item is added', {
      tag:'@clear'
    },async ({ page }) => {
    // create a new todo locator
    const newTodo = page.getByPlaceholder('What needs to be done?');

    // Create one todo item.
    await newTodo.fill(TODO_ITEMS[0]);
    await newTodo.press('Enter');

    // Check that input is empty.
    await expect(newTodo).toBeEmpty();
    });

    test('should append new items to the bottom of the list', {
      tag: '@add'
    },async ({ page }) => {
        // Create 3 items.
        // create a new todo locator
        const newTodo = page.getByPlaceholder('What needs to be done?');

        for (const item of TODO_ITEMS) {
          await newTodo.fill(item);
          await newTodo.press('Enter');
        }
    
        // create a todo count locator
        const todoCount = page.getByTestId('todo-count')
        
        // check we have three items
        await expect(todoCount).toHaveText('3 items left');
    
        // Check all items in one call.
        await expect(page.getByTestId('todo-title')).toHaveText(TODO_ITEMS);
    });

    test('should allow me to mark items as complete', {
      tag: '@markCompleted'
    },async ({ page }) => {
        // create a new todo locator
        const newTodo = page.getByPlaceholder('What needs to be done?');
    
        // Create two items.
        for (const item of TODO_ITEMS.slice(0, 2)) {
          await newTodo.fill(item);
          await newTodo.press('Enter');
        }
    
        // Check first item.
        const firstTodo = page.getByTestId('todo-item').nth(0);
        await firstTodo.getByRole('checkbox').check();
        await expect(firstTodo).toHaveClass('completed');
    
        // Check second item.
        const secondTodo = page.getByTestId('todo-item').nth(1);
        await expect(secondTodo).not.toHaveClass('completed');
        await secondTodo.getByRole('checkbox').check();
    
        // Assert completed class.
        await expect(firstTodo).toHaveClass('completed');
        await expect(secondTodo).toHaveClass('completed');
    });

    test('should allow me to un-mark items as complete', {
      tag: '@unmark'
    },async ({ page }) => {
        // create a new todo locator
        const newTodo = page.getByPlaceholder('What needs to be done?');
    
        // Create two items.
        for (const item of TODO_ITEMS.slice(0, 2)) {
          await newTodo.fill(item);
          await newTodo.press('Enter');
        }
    
        const firstTodo = page.getByTestId('todo-item').nth(0);
        const secondTodo = page.getByTestId('todo-item').nth(1);
        const firstTodoCheckbox = firstTodo.getByRole('checkbox');
    
        await firstTodoCheckbox.check();
        await expect(firstTodo).toHaveClass('completed');
        await expect(secondTodo).not.toHaveClass('completed');
    
        await firstTodoCheckbox.uncheck();
        await expect(firstTodo).not.toHaveClass('completed');
        await expect(secondTodo).not.toHaveClass('completed');
    });
})