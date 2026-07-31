@echo off
setlocal
cd /d "%~dp0"

echo.
echo === ITM University setup ===
echo.

if not exist package.json (
  echo ERROR: package.json not found.
  echo Make sure you opened the extracted project folder that contains:
  echo   package.json, backend\, frontend\
  echo.
  pause
  exit /b 1
)

echo Installing backend...
pushd backend
call npm install
if errorlevel 1 goto :fail
popd

echo.
echo Installing frontend...
pushd frontend
call npm install
if errorlevel 1 goto :fail
popd

echo.
echo Done.
echo.
echo Open TWO terminals in this folder:
echo   1^) npm run dev:backend
echo   2^) npm run dev:frontend
echo.
echo Then open http://localhost:5173
echo.
pause
exit /b 0

:fail
echo.
echo Install failed. See errors above.
pause
exit /b 1
