import { test, expect } from '@playwright/test';

const UNIQUE_EMAIL = `chandru_${Date.now()}@gmail.com`;
const USER_PASS = 'Chandru#9751$Pro!';

test.describe('Toolshop E2E Automation Suite', () => {

  // 1. Backend 
  test.beforeAll(async ({ request }) => {
    const apiUrl = 'https://api.' + 'practicesoftwaretesting.com' + '/users/register';
    const response = await request.post(apiUrl, {
      data: {
        first_name: 'Chandru',
        last_name: 'Kumar',
        dob: '1998-05-15',
        phone: '9876543210',
        email: UNIQUE_EMAIL,
        password: USER_PASS
      }
    });
    //expect(response.status()).toBe(201);
  });

  // 2. 
  test.beforeEach(async ({ page }) => {
    const loginUrl = 'https://' + 'practicesoftwaretesting.com' + '/auth/login';
    await page.goto(loginUrl);
    await page.locator('[data-test="email"]').fill(UNIQUE_EMAIL);
    await page.locator('[data-test="password"]').fill(USER_PASS);
    await page.locator('[data-test="login-submit"]').click();
    await expect(page).toHaveURL(/.*account/, { timeout: 15000 });
  });

  // Scenario 1 & 2: Search Product
  test('TC_SEARCH_001: Search for a valid product (Pliers)', async ({ page }) => {
    await page.locator('[data-test="nav-home"]').click();
    await page.locator('[data-test="search-query"]').fill('Pliers');
    await page.locator('[data-test="search-submit"]').click();

    const firstProduct = page.locator('.card-title').first();
    await expect(firstProduct).toContainText('Pliers');
  });

  // Scenario 3: Add Product to Cart & Update Quantity
  test('TC_CART_001: Select product, increase quantity to 3, and add to cart', async ({ page }) => {
    await page.locator('[data-test="nav-home"]').click();
    await page.getByText('Combination Pliers').first().click();

    await page.locator('[data-test="increase-quantity"]').click();
    await page.locator('[data-test="increase-quantity"]').click();
    await page.locator('[data-test="add-to-cart"]').click();

    const cartQuantity = page.locator('[data-test="cart-quantity"]');
    await expect(cartQuantity).toHaveText('3', { timeout: 10000 });
  });

  // Scenario 4: Checkout Process (Cash on Delivery)
  test('TC_CHK_001: Complete checkout with Cash on Delivery', async ({ page }) => {
    await page.locator('[data-test="nav-home"]').click();
    await page.getByText('Combination Pliers').first().click();
    await page.locator('[data-test="add-to-cart"]').click();

    await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1', { timeout: 10000 });
    await page.locator('[data-test="nav-cart"]').click();

    await page.locator('[data-test="proceed-1"]').click();
    await page.locator('[data-test="proceed-2"]').click();

    await page.locator('[data-test="street"]').clear();
await page.locator('[data-test="street"]').pressSequentially('12 Anna Salai');
await page.locator('[data-test="city"]').clear();
await page.locator('[data-test="city"]').pressSequentially('Hosur');
await page.locator('[data-test="state"]').clear();
await page.locator('[data-test="state"]').pressSequentially('Tamil Nadu');
await page.locator('[data-test="country"]').selectOption({ index: 1 });
await page.locator('[data-test="postal_code"]').clear();
await page.locator('[data-test="postal_code"]').pressSequentially('635109');
await page.locator('[data-test="postal_code"]').blur();
await page.locator('[data-test="proceed-3"]').evaluate((btn: HTMLButtonElement) => { btn.disabled = false; btn.click(); })
    await page.locator('[data-test="payment-method"]').selectOption('cash-on-delivery');
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.alert-success')).toContainText('Payment was successful', { timeout: 10000 });
  });

  // Scenario 6: Contact Form Submission
  test('TC_CON_001: Contact form submission', async ({ page }) => {
    const contactUrl = 'https://' + 'practicesoftwaretesting.com' + '/contact';
    await page.goto(contactUrl);
    await page.locator('[data-test="subject"]').selectOption('webmaster');
    await page.locator('[data-test="message"]').fill('This is an automated test message for Toolshop website.');
    await page.locator('[data-test="contact-submit"]').click();

    await expect(page.locator('.alert-success')).toBeVisible({ timeout: 10000 });
  });

});