@echo off
echo ========================================
echo   Cat Game - GitHub Deployment Helper
echo ========================================
echo.

echo Checking required files...
echo.

if exist "index.html" (
    echo ✓ index.html found
) else (
    echo ✗ index.html missing
)

if exist "game.js" (
    echo ✓ game.js found
) else (
    echo ✗ game.js missing
)

if exist "manifest.json" (
    echo ✓ manifest.json found
) else (
    echo ✗ manifest.json missing
)

if exist "sw.js" (
    echo ✓ sw.js found
) else (
    echo ✗ sw.js missing
)

if exist "icon-192.png" (
    echo ✓ icon-192.png found
) else (
    echo ⚠ icon-192.png missing - Generate using create-icons.html
)

if exist "icon-512.png" (
    echo ✓ icon-512.png found
) else (
    echo ⚠ icon-512.png missing - Generate using create-icons.html
)

echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo 1. If icons are missing, open create-icons.html in browser
echo 2. Download icon-192.png and icon-512.png
echo 3. Go to github.com and create new repository
echo 4. Upload all files to your repository
echo 5. Enable GitHub Pages in repository settings
echo.
echo Your files will be ready for GitHub Pages!
echo.
pause