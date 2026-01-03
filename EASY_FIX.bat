@echo off
echo ========================================
echo   Installing Dependencies...
echo ========================================
echo.

cd test
echo Installing express and cors...
call npm install express cors
echo.

cd ..
echo ========================================
echo   Dependencies installed!
echo ========================================
echo.
echo Now you can run:
echo   node test/mock-api-server.js
echo.
pause






