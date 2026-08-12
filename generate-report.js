const fs = require('fs');
const path = require('path');
const reporter = require('multiple-cucumber-html-reporter');
const { exec } = require('child_process');

// Generate timestamp for report folder (IST)
const now = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour12: false,
});
const [date, time] = now.split(', ');
const formattedDate = date.split('/').reverse().join('-');
const formattedTime = time.replace(/:/g, '-').replace(/\s/g, '-');
const timestamp = `${formattedDate}_${formattedTime}`;

const jsonFile = path.join(__dirname, 'reports', 'cucumber-report.json');
const reportDir = path.join(__dirname, 'playwright-reports', `report-${timestamp}`);

// Check if JSON report exists
if (!fs.existsSync(jsonFile)) {
  console.error('❌ JSON file not found. Please run tests first.');
  process.exit(1);
}

reporter.generate({
  jsonDir: path.join(__dirname, 'reports'),
  reportPath: reportDir,
  metadata: {
    browser: {
      name: 'chromium',
      version: 'latest'
    },
    device: 'Local machine',
    platform: {
      name: 'Windows',
      version: '10'
    }
  },
  customData: {
    title: 'Test Execution Info',
    data: [
      { label: 'Project', value: 'Playwright + Cucumber' },
      { label: 'Executed At (IST)', value: now }
    ]
  }
});

// Open report in browser
const reportFile = path.join(reportDir, 'index.html');
exec(`start "" "${reportFile}"`, (err) => {
  if (err) {
    console.error('❌ Could not open report automatically:', err.message);
  } else {
    console.log(`✅ Report created and opened: ${reportFile}`);
  }
});
