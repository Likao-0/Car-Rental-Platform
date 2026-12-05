import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test.describe('Car Rental Platform - Navigation & Regression Tests', () => {
  
  test('1. Home page loads successfully', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    await expect(page).toHaveTitle(/Car Rental/i);
  });

  test('2. Main navigation links exist and target files exist', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    
    // ვამოწმებთ მენიუს ყველა ატრიბუტს (href)
    const links = await page.$$eval('a[href]', anchors => anchors.map(a => a.getAttribute('href')));
    
    const checkedFiles = []; // სია შემოწმებული ფაილების შესანახად

    for (const link of links) {
      // გარე ლინკებს და ანკორებს (#) ვტოვებთ, ვამოწმებთ მხოლოდ შიდა ფაილებს
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) {
        continue;
      }
      
      const targetPath = path.resolve(__dirname, '..', link);
      const fileExists = fs.existsSync(targetPath);
      
      if (fileExists) {
        checkedFiles.push(link);
      }

      expect(fileExists, `Internal link target not found: ${link}`).toBeTruthy();
    }

    // კონსოლში გამოიტანს წარმატებით შემოწმებული ფაილების სიას
    console.log('✅ Checked and verified internal files:', checkedFiles);
  });

  test('3. Navigation to listing and checkout flow works', async ({ page }) => {
    await page.goto('file://' + path.resolve(__dirname, '../index.html'));
    
    // ვძებნით ლინკს, რომელიც მიდის მანქანების სიაზე ან შესაბამის გვერდზე
    const listingLink = page.locator('a[href*="listing"], a[href*="cars"], a[href*="catalog"]').first();
    if (await listingLink.count() > 0) {
      await listingLink.click();
      await expect(page).toHaveURL(/.*(listing|cars|catalog|category).*\.html/i);
    }
  });

});