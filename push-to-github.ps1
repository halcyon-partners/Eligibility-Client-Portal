# Halcyon Partners — Push to GitHub
# Run this once in PowerShell from any directory.
# Prerequisite: the repo "Scoping-Questionnaire" must already exist at
#   https://github.com/halcyon-partners/Scoping-Questionnaire
# and you must be signed into GitHub (git credential manager or SSH key).

$project = "C:\Users\chypa\Claude\Projects\Carbon\Plastic Credits Verra"
Set-Location $project

git init -b main
git config user.name  "halcyon-partners"
git config user.email "charlieparker0612@gmail.com"

# .gitignore
@"
node_modules/
.next/
.env
.env.local
*.log
.DS_Store
Thumbs.db
"@ | Set-Content .gitignore

git add -A

git commit -m "Initial commit — Halcyon Partners Scoping Questionnaire

- halcyon-eligibility-check.html  : 8-question Verra eligibility quiz
- halcyon-portal.html             : Client portal dashboard
- halcyon-scoping.html            : Full 21-field standalone questionnaire
- halcyon-scoping/                : Next.js 14 app (TypeScript, Tailwind)
- HP brand: Plus Jakarta Sans, teal/gold/ocean/parchment palette"

git remote add origin https://github.com/halcyon-partners/Scoping-Questionnaire.git
git push -u origin main

Write-Host ""
Write-Host "Done! View at: https://github.com/halcyon-partners/Scoping-Questionnaire" -ForegroundColor Green
