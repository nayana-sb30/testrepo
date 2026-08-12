$ts = Get-Date -Format "yyyyMMdd_HHmmss"
Set-Content -Path "latest_timestamp.txt" -Value $ts
$dir = "allure-reports/allure-report-$ts"
npx cucumber-js --require features/step-definitions/*.js --format ./allure-formatter.mjs
npx allure generate allure-results --clean -o $dir
Start-Process "$dir/index.html"
