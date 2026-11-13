# Run this script to push your portfolio to GitHub
Set-Location -Path $PSScriptRoot
Write-Host "Pushing portfolio to GitHub (https://github.com/tayssirgbr/tayssirgbr.github.io)..." -ForegroundColor Cyan
git push -u origin main
if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Successfully pushed! Your website will be live in 1-2 minutes at:" -ForegroundColor Green
    Write-Host "👉 https://tayssirgbr.github.io/" -ForegroundColor Yellow
} else {
    Write-Host "`n⚠️ If you haven't created the repository yet on GitHub, please create it first at:" -ForegroundColor Red
    Write-Host "https://github.com/new (Name: tayssirgbr.github.io, Public)" -ForegroundColor Cyan
}
pause
