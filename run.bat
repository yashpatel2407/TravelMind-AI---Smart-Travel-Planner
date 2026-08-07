@echo off
title TravelMind AI - Startup Wizard

echo ==================================================
echo         TravelMind AI - Smart Travel Planner      
echo ==================================================
echo.

echo [1/4] Initializing local SQLite Admin Database...
python python/admin_db.py --action init
echo.

echo [2/4] Seeding MongoDB Database collections...
cd backend
call npm run seed
cd ..
echo.

echo [3/4] Running Pandas travel stats analytics report...
python python/data_analysis.py
echo.

echo [4/4] Starting Frontend and Backend Development Servers...
echo.
echo Launching MERN Backend on Port 5000...
start cmd /k "title TravelMind AI Backend && cd backend && npm run dev"

echo Launching React Frontend on Port 3000...
start cmd /k "title TravelMind AI Frontend && cd frontend && npm run dev"

echo.
echo ==================================================
echo  Startup completed successfully!
echo  React Frontend: http://localhost:3000
echo  MERN API Backend: http://localhost:5000
echo  Admin Account: admin@travelmind.com / adminpassword
echo  User Account: yash@travelmind.com / yashpassword
echo ==================================================
echo.
pause
