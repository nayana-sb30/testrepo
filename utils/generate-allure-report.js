import { execSync } from 'child_process';

const timestamp = new Date()
  .toISOString()
  .replace(/[-:.]/g, '')
  .replace('T', '_')
  .slice(0, 15);

const outputDir = `allure-report-${timestamp}`;

console.log(`📁 Generating Allure report in folder: ${outputDir}`);

try {
  execSync(`npx allure generate allure-results --clean -o ${outputDir}`, { stdio: 'inherit' });
  console.log(`✅ Allure report generated at: ${outputDir}`);
} catch (err) {
  console.error('❌ Failed to generate Allure report:', err.message);
  process.exit(1);
}
