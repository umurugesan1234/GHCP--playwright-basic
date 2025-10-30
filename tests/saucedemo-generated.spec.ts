import { test, expect } from '@playwright/test';

test('SauceDemo - Complete Shopping Flow', async ({ page }) => {
  // Navigate to SauceDemo website
  await page.goto('https://www.saucedemo.com/');
  
  // Verify we're on the login page
  await expect(page.locator('[data-test="username"]')).toBeVisible();
  await expect(page.locator('[data-test="password"]')).toBeVisible();
  
  // Login with standard_user credentials
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  
  // Verify successful login - should be on inventory page
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');
  
  // Add Sauce Labs Backpack to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  
  // Verify the product was added to cart
  // Button should change from "Add to cart" to "Remove"
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
  
  // Verify cart badge shows 1 item
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  
  // Navigate to cart to show cart contents
  await page.locator('[data-test="shopping-cart-link"]').click();
  
  // Verify we're on the cart page
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  await expect(page.locator('.title')).toHaveText('Your Cart');
  
  // Verify the Sauce Labs Backpack is in the cart with correct details
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
  await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
  
  // Verify cart contains the expected description
  await expect(page.locator('[data-test="inventory-item-desc"]')).toContainText('carry.allTheThings()');
  
  // Verify Continue Shopping and Checkout buttons are present
  await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
  await expect(page.locator('[data-test="checkout"]')).toBeVisible();
});