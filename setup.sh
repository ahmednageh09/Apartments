#!/bin/bash

echo "🏠 Setting up Apartments Listing Application..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"

# Create environment files if they don't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating backend environment file..."
    cp backend/env.example backend/.env
fi

if [ ! -f frontend/.env.local ]; then
    echo "📝 Creating frontend environment file..."
    echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > frontend/.env.local
fi

echo "🚀 Starting services with Docker Compose..."

# Start the services
docker-compose up --build -d

echo "⏳ Waiting for services to be ready..."

# Wait for the database to be ready
echo "🔄 Waiting for database to be ready..."
sleep 10

# Check if the backend is ready
echo "🔄 Waiting for backend to be ready..."
until curl -f http://localhost:3001/apartments > /dev/null 2>&1; do
    echo "⏳ Backend is starting up..."
    sleep 5
done

echo "🌱 Seeding database with sample data..."

# Run the seed script
cd backend
npm install
npm run seed
cd ..

echo "✅ Setup completed successfully!"
echo ""
echo "🌐 Application URLs:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo "   API Documentation: http://localhost:3001/api"
echo ""
echo "📚 To stop the application, run: docker-compose down"
echo "📚 To view logs, run: docker-compose logs -f"
echo ""
echo "🎉 Happy apartment hunting!"
