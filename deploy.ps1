# Quick Deploy to GitHub Pages
# Run this script to deploy your app

Write-Host "🚀 HMR Financial Planning - Quick Deploy Script" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
try {
    git --version | Out-Null
    Write-Host "✅ Git is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first: https://git-scm.com/download/win" -ForegroundColor Red
    pause
    exit
}

Write-Host ""
Write-Host "📋 Pre-Deployment Checklist:" -ForegroundColor Yellow
Write-Host "   1. Have you tested the app locally?" -ForegroundColor White
Write-Host "   2. Are all features working correctly?" -ForegroundColor White
Write-Host "   3. Do you have a GitHub account?" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Continue with deployment? (Y/N)"
if ($continue -ne "Y" -and $continue -ne "y") {
    Write-Host "Deployment cancelled." -ForegroundColor Yellow
    pause
    exit
}

Write-Host ""
Write-Host "🔧 Step 1: Initializing Git Repository..." -ForegroundColor Cyan

# Initialize git if not already done
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git repository already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "📦 Step 2: Staging files..." -ForegroundColor Cyan
git add .
Write-Host "✅ Files staged" -ForegroundColor Green

Write-Host ""
$commitMessage = Read-Host "Enter commit message (or press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Deploy HMR Financial Planning App - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

git commit -m "$commitMessage"
Write-Host "✅ Changes committed" -ForegroundColor Green

Write-Host ""
Write-Host "🌐 Step 3: Setting up GitHub remote..." -ForegroundColor Cyan
Write-Host ""
Write-Host "Please create a new repository on GitHub:" -ForegroundColor Yellow
Write-Host "   1. Go to: https://github.com/new" -ForegroundColor White
Write-Host "   2. Repository name: hmr-financial-planning" -ForegroundColor White
Write-Host "   3. Make it PUBLIC (required for free GitHub Pages)" -ForegroundColor White
Write-Host "   4. Do NOT initialize with README" -ForegroundColor White
Write-Host "   5. Click 'Create repository'" -ForegroundColor White
Write-Host ""

$username = Read-Host "Enter your GitHub username"
$repoName = Read-Host "Enter repository name (default: hmr-financial-planning)"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "hmr-financial-planning"
}

$remoteUrl = "https://github.com/$username/$repoName.git"

# Check if remote already exists
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "⚠️  Remote 'origin' already exists: $existingRemote" -ForegroundColor Yellow
    $updateRemote = Read-Host "Update remote URL? (Y/N)"
    if ($updateRemote -eq "Y" -or $updateRemote -eq "y") {
        git remote set-url origin $remoteUrl
        Write-Host "✅ Remote URL updated" -ForegroundColor Green
    }
} else {
    git remote add origin $remoteUrl
    Write-Host "✅ Remote added: $remoteUrl" -ForegroundColor Green
}

Write-Host ""
Write-Host "📤 Step 4: Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "   You may need to enter your GitHub credentials..." -ForegroundColor Yellow

try {
    git branch -M main
    git push -u origin main
    Write-Host "✅ Code pushed to GitHub successfully!" -ForegroundColor Green
} catch {
    Write-Host "❌ Push failed. You may need to:" -ForegroundColor Red
    Write-Host "   1. Create the repository on GitHub first" -ForegroundColor Yellow
    Write-Host "   2. Set up GitHub authentication (Personal Access Token)" -ForegroundColor Yellow
    Write-Host "   3. Run: git push -u origin main manually" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎯 Step 5: Enable GitHub Pages..." -ForegroundColor Cyan
Write-Host ""
Write-Host "To complete deployment:" -ForegroundColor Yellow
Write-Host "   1. Go to: https://github.com/$username/$repoName/settings/pages" -ForegroundColor White
Write-Host "   2. Under 'Source', select 'main' branch" -ForegroundColor White
Write-Host "   3. Select '/ (root)' folder" -ForegroundColor White
Write-Host "   4. Click 'Save'" -ForegroundColor White
Write-Host ""
Write-Host "Your app will be available at:" -ForegroundColor Green
Write-Host "   https://$username.github.io/$repoName/" -ForegroundColor Cyan
Write-Host ""
Write-Host "⏳ It may take 1-2 minutes for the site to go live." -ForegroundColor Yellow
Write-Host ""
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host "🎉 Deployment process complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Wait 1-2 minutes for GitHub Pages to build" -ForegroundColor White
Write-Host "   2. Visit your live URL" -ForegroundColor White
Write-Host "   3. Test all features thoroughly" -ForegroundColor White
Write-Host "   4. Share with users for feedback" -ForegroundColor White
Write-Host ""

pause
