// @ts-check
import { defineConfig, devices } from '@playwright/test';
import path from 'path';  // ✅ added

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');  // ✅ added
const reportDir = path.join('playwright-reports', `run-${timestamp}`);  // ✅ added

/** @see https://playwright.dev/docs/test-configuration */
const config = defineConfig({   // ✅ fixed: wrap with defineConfig

  testDir: './tests',
  // retries: 2,
  // workers: 3,
  timeout: 40 * 1000,          // timeout for script
  expect: {
    timeout: 40 * 1000,        // timeout for assertions
  },

  // ✅ customized reporter
  reporter: [['html', { outputFolder: reportDir }]],

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'off',
        video: 'retain-on-failure',
        trace: 'on',
        // ...devices['Galaxy S24']
      }
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: true,
        screenshot: 'off',
        //   ignoreHttpErrors : true,
     //   permission : ['Geolocation'],
       trace: 'on'
       //viewport : {width:720, height:720}
      }
    }
  ]
});

export default config; // ✅ updated to ES module format




