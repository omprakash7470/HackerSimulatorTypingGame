Write-Host "Refreshing Maven project..." -ForegroundColor Green
.\mvnw.cmd clean
.\mvnw.cmd dependency:resolve
.\mvnw.cmd compile
Write-Host "Project refresh complete!" -ForegroundColor Green
Read-Host "Press Enter to continue" 