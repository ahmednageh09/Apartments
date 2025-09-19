@echo off
echo 🏠 Setting up Apartments Listing Application...

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed

REM Create environment files if they don't exist
if not exist backend\.env (
    echo 📝 Creating backend environment file...
    copy backend\env.example backend\.env
)

if not exist frontend\.env.local (
    echo 📝 Creating frontend environment file...
    echo NEXT_PUBLIC_API_URL=http://localhost:3001 > frontend\.env.local
)

echo 🚀 Starting services with Docker Compose...

REM Start the services
docker-compose up --build -d

echo ⏳ Waiting for services to be ready...

REM Wait for the database to be ready
echo 🔄 Waiting for database to be ready...
timeout /t 10 /nobreak >nul

REM Check if the backend is ready
echo 🔄 Waiting for backend to be ready...
:wait_backend
curl -f http://localhost:3001/apartments >nul 2>&1
if %errorlevel% neq 0 (
    echo ⏳ Backend is starting up...
    timeout /t 5 /nobreak >nul
    goto wait_backend
)

echo 🌱 Seeding database with sample data...

REM Run the seed script
cd backend
call npm install
call npm run seed
cd ..

echo ✅ Setup completed successfully!
echo.
echo 🌐 Application URLs:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:3001
echo    API Documentation: http://localhost:3001/api
echo.
echo 📚 To stop the application, run: docker-compose down
echo 📚 To view logs, run: docker-compose logs -f
echo.
echo 🎉 Happy apartment hunting!
pause
