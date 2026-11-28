@echo off
rem Signs in to npm (in your browser) and publishes the two Plety packages: plety (SDK and CLI) and plety-mcp.
rem Run it from a normal terminal: double-click it, or type its full path and press Enter.
rem Your password and any one-time code stay between you and npm.
cd /d "%~dp0..\packages\plety" || exit /b 1
echo.
echo Step 1 of 3: sign in to npm. Press ENTER when asked to open the browser, then sign in (or create a free account).
call npm login || goto :fail
echo.
echo Step 2 of 3: publishing plety ...
call npm publish --access public || goto :fail
cd /d "%~dp0..\packages\plety-mcp" || goto :fail
echo.
echo Step 3 of 3: publishing plety-mcp ...
call npm publish --access public || goto :fail
echo.
echo Done: https://www.npmjs.com/package/plety-sdk and https://www.npmjs.com/package/plety-mcp
pause
exit /b 0
:fail
echo.
echo Something went wrong above. Copy the message into the Claude chat.
pause
exit /b 1
