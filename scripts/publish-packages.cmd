@echo off
rem Publishes the two Plety npm packages: plety (SDK and CLI) and plety-mcp. This PC is already signed in to npm.
rem npm asks you to confirm each publish with your second factor: press ENTER to open the browser, confirm, then come back.
cd /d "%~dp0..\packages\plety" || exit /b 1
echo.
echo Step 1 of 2: publishing plety-sdk (SDK and CLI). When npm asks, press ENTER and confirm in the browser.
call npm publish --access public --auth-type=web || goto :fail
cd /d "%~dp0..\packages\plety-mcp" || goto :fail
echo.
echo Step 2 of 2: publishing plety-mcp. Confirm in the browser again.
call npm publish --access public --auth-type=web || goto :fail
echo.
echo Done: https://www.npmjs.com/package/plety-sdk and https://www.npmjs.com/package/plety-mcp
pause
exit /b 0
:fail
echo.
echo Something went wrong above. Copy the message into the Claude chat.
pause
exit /b 1
