

import { test, expect } from '@playwright/test';

test('Playwright Todo Demo Test', async ({ page }) => {
  // 1. Playwright-இன் அதிகாரப்பூர்வ டெமோ பக்கத்திற்குச் செல்ல
  await page.goto('https://playwright.dev');

  // 2. ஒரு புதிய வேலைப் பட்டியலை (Todo Item) டைப் செய்ய
  const newTodo = page.getByPlaceholder('What needs to be done?');
  await newTodo.fill('Learn Playwright');
  await newTodo.press('Enter');

  // 3. நாம் உள்ளிட்ட 'Learn Playwright' அங்குத் தோன்றுகிறதா என உறுதி செய்ய
  await expect(page.locator('.todo-list')).toContainText('Learn Playwright');
});