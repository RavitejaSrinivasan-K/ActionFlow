// @ts-check
import { test, expect } from '@playwright/test';

test('Handling Demobalze ', async ({ page }) => {

  await page.goto('https://demoblaze.com/');

  // Click on the "Laptops" category
  await page.click('a:has-text("Laptops")');

  // Wait for the laptops to load
  await page.waitForSelector('.card-title a');

  // Click on the first laptop in the list
  const firstLaptop = page.locator('.card-title a').first();
  const laptopName = await firstLaptop.textContent();
  await firstLaptop.click();

  // Wait for the product details page to load
  await page.waitForSelector('.name');       

  // Verify that the laptop name on the product page matches the one clicked
  const productName = await page.locator('.name').textContent();
  expect(productName).toBe(laptopName?.trim())

  await page.screenshot({ path:'tests/images' +'/laptop_product_page.png' }); 
  await page.close();

});
