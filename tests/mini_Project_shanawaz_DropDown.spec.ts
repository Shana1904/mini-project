import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('Rediff Registration Automation Suite', () => {

    // HOOK: Runs before the test starts
    test.beforeEach(async ({ page }) => {
        await page.goto('https://mail.rediff.com/cgi-bin/login.cgi', { waitUntil: 'networkidle' });
        // Click on "Create a new account"
        await page.getByRole('link', { name: 'Get a new Rediffmail ID' }).click();
    });

    test('Handle Dropdown, Assertions and Proof of Execution', async ({ page }) => {
        // --- DATE HANDLING (dd/mm/yy for console, dd-mm-yy for filename) ---
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yy = today.getFullYear().toString().slice(-2);
        
        const displayDate = `${dd}/${mm}/${yy}`; // For Console
        const fileDate = `${dd}-${mm}-${yy}`;    // For Filename (No slashes allowed)

        console.log(`Execution Started: ${displayDate}`);

        // --- STEP 1: Fill Basic Details ---
        await page.locator('input[name^="name"]').fill('Kamal');
        const randomID = `kamal${Math.floor(Math.random() * 10000)}`;
        await page.locator('input[name^="login"]').fill(randomID);
        await page.locator('input[value="Check availability"]').click();

        // --- STEP 2: Synchronization for Server Stability ---
        const suggestion = page.locator('#radio_login').first();
        const systemError = page.locator('text=The system cannot process your request');

        await Promise.race([
            suggestion.waitFor({ state: 'visible' }).catch(() => {}),
            systemError.waitFor({ state: 'visible' }).catch(() => {})
        ]);

        if (await systemError.isVisible()) {
            console.log("Note: Rediff server error encountered. Proceeding to Country Dropdown.");
        }

        // --- STEP 3: Country Dropdown Operations (Requirement) ---
        const countryDropdown = page.locator('#country');
        
        // Ensure options are attached to DOM before counting
        await countryDropdown.locator('option').first().waitFor({ state: 'attached' });

        // 1. Fetch all country names
        const allCountries = await countryDropdown.locator('option').allInnerTexts();
        console.log('--- List of Available Countries ---');
        allCountries.forEach(name => {
            if (name.trim()) console.log(name.trim());
        });

        // 2. Print total count
        console.log(`Total count of countries: ${allCountries.length}`);

        // 3. Select "India" and 4. Print selected name
        await countryDropdown.selectOption({ label: 'India' });
        const selectedText = await countryDropdown.evaluate((el: HTMLSelectElement) => 
            el.options[el.selectedIndex].text
        );
        console.log(`Selected Country Name: ${selectedText}`);

        // --- STEP 4: Assertions ---
        // Verify visible text matches "India"
        expect(selectedText).toBe('India');
        // Verify internal value for India is '99'
        await expect(countryDropdown).toHaveValue('99');
        
        console.log(`Validation Successful: Country is India (${displayDate})`);

        // --- STEP 5: Date of Birth Selection ---
        await page.locator('select[name^="DOB_Day"]').selectOption('20');
        await page.locator('select[name^="DOB_Month"]').selectOption('JUN');
        await page.locator('select[name^="DOB_Year"]').selectOption('2000');

        // --- STEP 6: Save Screenshot with Date-specific filename ---
        const screenshotDir = './screenshots';
        if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir);

        const screenshotPath = `screenshots/Validation_${fileDate}.png`;
        await page.screenshot({ path: screenshotPath, fullPage: true });
        
        console.log(`Screenshot saved successfully: ${screenshotPath}`);
    });
});