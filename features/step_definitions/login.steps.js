const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('user is on login page', async function () {
  await this.page.goto('https://demoblaze.com/');
  // Keep the homepage ready; sign-up/login modals will be opened by steps
  await this.page.waitForSelector('#login2');
});

When('user enters valid credentials', async function () {
  const username = `testuser_${Date.now()}`;
  const password = 'Password123!';
  this.credentials = { username, password };

  // Sign up first to ensure valid credentials
  await this.page.click('#signin2');
  await this.page.waitForSelector('#sign-username');
  await this.page.fill('#sign-username', username);
  await this.page.fill('#sign-password', password);
  this.page.once('dialog', async dialog => dialog.accept());
  await this.page.click('#signInModal button:has-text("Sign up")');
  await this.page.waitForTimeout(1000);

  // Now login using the same credentials
  await this.page.click('#login2');
  await this.page.fill('#loginusername', username);
  await this.page.fill('#loginpassword', password);
  await this.page.click('#logInModal button:has-text("Log in")');
  await this.page.waitForSelector('#nameofuser');
});

Then('user should be logged in', async function () {
  const welcome = (await this.page.locator('#nameofuser').textContent())?.trim();
  assert.ok(welcome && welcome.includes(this.credentials.username));
});
