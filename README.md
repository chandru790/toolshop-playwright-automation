# Toolshop Playwright Automation

End-to-end automated test suite built with [Playwright](https://playwright.dev) and TypeScript for the Toolshop web application (practicesoftwaretesting.com).

## Project Structure
- tests/ — Automated test specifications (Login, Search & Filter, Add to Cart, etc.)
- playwright.config.ts — Playwright test runner and browser configuration
- package.json — Project dependencies and scripts

## Setup & Installation

1. *Clone the repository:*
   ```bash
   git clone https://github.com
   cd toolshop-playwright-automation 
 
```
2. **Install dependencies:**
    ```bash
   npm install
   npx playwright install
   ```
   ## Running Tests
- **Run all tests (headless):**
  ``` bash
  npx playwright test
   ```

- **Run tests with UI mode:**
  ``` bash
  npx playwright test --ui
   ```

- **View the HTML test report:**
 ``` bash
  npx playwright show-report
  ```
