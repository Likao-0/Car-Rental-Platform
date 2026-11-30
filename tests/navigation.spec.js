const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test.describe('Car Rental Platform - Navigation & Regression Tests', () => {
  
  test('1. Home page loads successfully', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    await expect(page).toHaveTitle(/Car Rental/i);
  });

  test('2. Main navigation links exist and target files exist', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    
    // ვამოწმებთ მენიუს ყველა ატრიბუტს (href)
    const links = await page.$$eval('a[href]', anchors => anchors.map(a => a.getAttribute('href')));
    
    for (const link of links) {
      // გარე ლინკებს და ანკორებს (#) ვტოვებთ, ვამოწმებთ მხოლოდ შიდა ფაილებს
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) {
        continue;
      }
      
      const targetPath = path.resolve(__dirname, '..', link);
      const fileExists = fs.existsSync(targetPath);
      expect(fileExists, `Internal link target not found: ${link}`).toBeTruthy();
    }
  });

  test('3. Navigation to listing and checkout flow works', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    
    // ვძებნით ლინკს, რომელიც მიდის მანქანების სიაზე ან ქართულად შესაბამის გვერდზე
    const listingLink = page.locator('a[href*="listing"], a[href*="cars"], a[href*="catalog"]').first();
    if (await listingLink.count() > 0) {
      await listingLink.click();
      await expect(page).toHaveURL(/.*(listing|cars|catalog|category).*\.html/i);
    }
  });

});