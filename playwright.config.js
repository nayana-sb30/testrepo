// 

// @ts-check
import { defineConfig, devices } from '@playwright/test';
import path from 'path'; // ✅ Required for dynamic report path

// ✅ Simple IST timestamp function
const now = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour12: false,
});

const [datePart, timePart] = now.split(', ');
const formattedDate = datePart.split('/');//.reverse().join('-'); // DD/MM/YYYY → YYYY-MM-DD
const formattedTime = timePart.replace(/:/g, '-'); // HH:MM:SS → HH-MM-SS

const reportDir = path.join('playwright-reports-tests', `report-${formattedDate}_${formattedTime}`);


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({  // ✅ Use defineConfig wrapper

  testDir: './tests',

  // ✅ Fixed typos: "timeput" → "timeout"
  timeout: 40 * 1000, // test timeout
  expect: {
    timeout: 40 * 1000, // assertion timeout
  },

  // ✅ Reporter with dynamic folder
  reporter: [['html', { outputFolder: reportDir }]],

  use: {
    browserName: 'chromium',
    headless: true,
    screenshot: 'on',
    trace: 'on',
  },

});

module.exports = config;
