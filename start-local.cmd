@echo off
rem Starts the Green Life admin panel/API (port 8200) and the website (port 3000) in two windows.
rem Admin: http://127.0.0.1:8200/admin    Website: http://localhost:3000
cd /d "%~dp0"
set PHP=%~dp0.tools\php\php.exe
if not exist "%PHP%" set PHP=php
start "Green Life admin + API (8200)" cmd /k "cd /d "%~dp0backend" && set PHP_CLI_SERVER_WORKERS=4 && "%PHP%" artisan serve --host=127.0.0.1 --port=8200 --no-reload"
start "Green Life website (3000)" cmd /k "cd /d "%~dp0frontend" && npx nuxt dev --port 3000"
echo Admin:   http://127.0.0.1:8200/admin
echo Website: http://localhost:3000
