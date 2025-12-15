const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');

setDefaultTimeout(60 * 1000);

Before(async function () {
  this.browser = await chromium.launch();
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});

Given('I open the demoblaze homepage', async function () {
  await this.page.goto('https://demoblaze.com/');
});

When('I go to Laptops category', async function () {
  await this.page.click('a:has-text("Laptops")');
  await this.page.waitForSelector('.card-title a');
});

When('I click the first laptop', async function () {
  const firstLaptop = this.page.locator('.card-title a').first();
  this.laptopName = (await firstLaptop.textContent())?.trim();
  await firstLaptop.click();
  await this.page.waitForSelector('.name');
});

Then('I should see the product name matches the clicked laptop', async function () {
  const productName = (await this.page.locator('.name').textContent())?.trim();
  assert.strictEqual(productName, this.laptopName);
});

Then('I take a screenshot', async function () {
  await this.page.screenshot({ path: 'tests/images/laptop_product_page.png' });
});
