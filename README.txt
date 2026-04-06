============================================================
Rediff Registration & Dropdown Automation
Playwright Automation Project - User Guide
============================================================

1. PROJECT OVERVIEW
------------------------------------------------------------
This project automates the user registration workflow for Rediffmail using Playwright with TypeScript. 
It focuses on robust form handling, synchronization with server-side checks, and deep interaction with dropdown elements.

The automation demonstrates:

Form Registration: Systematic entry of personal and account details.

Synchronization: Using Promise.race to handle dynamic server responses (Availability Check vs. System Error).

Dropdown Handling: Extracting all items from the Country list, counting entries, and validating specific selections.

Data Validation: Multi-layered assertions for UI text and internal attribute values (e.g., India ID '99').

Proof of Execution: Dynamic screenshot generation and console logging with real-time timestamps.

------------------------------------------------------------

2. TECHNOLOGY STACK
------------------------------------------------------------
Automation Tool  : Playwright
Language         : TypeScript
Test Runner      : Playwright Test
Browsers         : Chromium (Desktop Chrome)
Operating System : Windows / macOS / Linux
Reporting        : Playwright HTML, Allure, Line Reporter

------------------------------------------------------------

3. PROJECT STRUCTURE
------------------------------------------------------------
REDIFFREGISTRATIONAUTOMATION
|
|-- allure-results
|-- node_modules
|-- playwright-report
|   |-- index.html
|-- screenshots
|   |-- Validation_DD-MM-YY.png
|-- test-results
|-- tests
|   |-- registration.spec.ts
|
|-- .gitignore
|-- package-lock.json
|-- package.json
|-- playwright.config.ts

Notes:
- "allure-results" contains raw data for Allure reporting.
- "screenshots" stores custom-named verification images.
- "test-results" holds videos and traces for debugging.

------------------------------------------------------------

4. PREREQUISITES
------------------------------------------------------------
1. Node.js (Version 16 or above)
2. npm (comes with Node.js)
3. Internet connection (for Rediff server interaction)

Verify installation using:
node -v
npm -v

------------------------------------------------------------

5. PROJECT SETUP
------------------------------------------------------------
Step 1: Install dependencies
npm install

Step 2: Install Playwright browsers
npx playwright install chromium

(Optional) Step 3: Allure CLI
- npm install -g allure-commandline

------------------------------------------------------------

6. TEST EXECUTION
------------------------------------------------------------
Run all tests:
npx playwright test

Run in headed mode (visible browser):
npx playwright test --headed

Open Playwright HTML report:
npx playwright show-report

Generate and open Allure report:
allure generate allure-results --clean -o allure-report
allure open allure-report

Notes:
- Video: on
- Screenshot: on
- Trace: on
- Action Timeout: 10000ms

------------------------------------------------------------

7. TEST SCENARIO DETAILS
------------------------------------------------------------
The Registration test performs the following steps:

1. Launch browser and navigate to Rediff Login.
2. Click "Get a new Rediffmail ID" to open the registration form.
3. Fill Basic Details (Name and a randomized Login ID).
4. Perform Availability Check and handle potential server "System Error" gracefully.
5. Interact with Country Dropdown:
   - Wait for options to be attached to the DOM.
   - Extract and log every country name in the list to the console.
   - Print total count of available countries.
   - Select "India" and verify the selection.
6. Assertions:
   - Validate displayed text is "India".
   - Validate internal value is "99".
7. Select Date of Birth (Day, Month, Year).
8. Capture a full-page screenshot with a date-specific filename (e.g., Validation_16-03-26.png).

------------------------------------------------------------

8. ARTIFACTS (SCREENSHOTS / VIDEOS / LOGS)
------------------------------------------------------------
Locations:
- HTML Report: playwright-report/index.html
- Custom Screenshots: screenshots/Validation_*.png
- Videos/Traces: test-results/

Screenshots/Videos:
- Screenshots: Captured for every test run ('on').
- Video: Recorded for every test run ('on').
- Trace: Generated for every run to allow deep execution replay.

------------------------------------------------------------

9. MULTIPLE BROWSERS & POPUP HANDLING
------------------------------------------------------------
Multiple Browsers:
- Currently configured for Chromium (Desktop Chrome).
- Expandable via playwright.config.ts projects array.

Synchronization:
- Uses "networkidle" for page loading.
- Uses "Promise.race" to synchronize between a successful UI update and a server error message.
- "waitFor({ state: 'attached' })" ensures dropdown data is ready before extraction.

------------------------------------------------------------

10. LOCATORS & DROPDOWNS
------------------------------------------------------------
Locators:
- getByRole('link', { name: 'Get a new Rediffmail ID' })
- locator('input[name^="name"]') (Attribute start-with selector)
- locator('#country') (ID selector)

Dropdowns:
- Handled via ".selectOption({ label: 'India' })".
- Multi-element extraction using ".locator('option').allInnerTexts()".
- Selected value validation using ".toHaveValue('99')".

------------------------------------------------------------

11. EXCEPTION HANDLING & STABILITY
------------------------------------------------------------
- The test uses ".catch(() => {})" within the race condition to prevent script crashes when a server-side suggestion doesn't appear.
- Conditional logic ("if (await systemError.isVisible())") allows the test to proceed even if the Rediff server is under heavy load.

------------------------------------------------------------

12. UTILITIES (OPTIONAL IDEAS)
------------------------------------------------------------
- Date Formatting: A custom utility inside the test converts "new Date()" into separate formats for human-readable logs (DD/MM/YY) and filesystem-safe names (DD-MM-YY).

------------------------------------------------------------

13. KEY PLAYWRIGHT CONCEPTS USED
------------------------------------------------------------
- Hooks (test.beforeEach)
- Locator API & Assertions (expect)
- Select/Dropdown Handling
- Promise.race for racing UI elements
- Screenshots and Video configuration
- Dynamic Date object manipulation

------------------------------------------------------------

14. NOTES / LIMITATIONS
------------------------------------------------------------
- Rediff's "Check availability" server is often slow or returns a 500 error; the script is designed to log this and continue.
- Filenames for screenshots do not allow slashes (/), so date separators are swapped to hyphens (-).

------------------------------------------------------------

15. HOW THIS MAPS TO THE CASE STUDY REQUIREMENTS
------------------------------------------------------------
- Handling multiple browsers: Configured in playwright.config.ts.
- Synchronization: Promise.race and element state waiting implemented.
- Dropdown Handling: Full list extraction, counting, and selection completed.
- Validate title/data: Assertions for selected text and values included.
- Capture screenshot: Automated full-page capture with dynamic naming.
- Proof of Execution: Detailed console logs with timestamps.

------------------------------------------------------------

16. AUTHOR
------------------------------------------------------------
Name      : Shaik Shanawaz Ahammad(Cognizant)
Role      : Programmer Analyst Trainee
Location  : Chennai, TN

============================================================
END OF README
============================================================