# 🏠 Apartments Listing Platform

A modern, full-stack apartment listing platform built with Next.js, NestJS, PostgreSQL, and Docker. Features a beautiful landing page with auto-sliding apartment showcases, advanced search and filtering, and detailed property views.

## ✨ Features

### 🎨 Frontend (Next.js)
- **Modern Landing Page** with auto-sliding apartment carousel
- **Advanced Search & Filtering** with real-time results
- **Responsive Design** optimized for all devices
- **Interactive Image Gallery** with full-screen modal
- **Professional Apartment Cards** with hover animations
- **Smooth Scrolling** navigation between sections
- **TypeScript** for type safety

### 🚀 Backend (NestJS)
- **RESTful API** with comprehensive endpoints
- **PostgreSQL Database** with TypeORM
- **Advanced Querying** with filtering and pagination
- **Database Seeding** with sample apartment data
- **CORS Configuration** for cross-origin requests
- **Production Ready** with optimized builds

### 🐳 DevOps
- **Docker Containerization** for easy deployment
- **Docker Compose** for local development
- **Production Configuration** with optimized settings
- **Database Migrations** and seeding
- **Environment Configuration** management

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Next.js Image** - Optimized images

### Backend
- **NestJS** - Node.js framework
- **TypeORM** - Database ORM
- **PostgreSQL** - Database
- **Class Validator** - Validation
- **Class Transformer** - Data transformation

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **PostgreSQL** - Database container

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git installed


### 1. Development Environment
```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up --build

# Or use the setup script
# Windows
setup.bat

# Linux/Mac
chmod +x setup.sh
./setup.sh
```

### 2. Production Environment
```bash
# Start production environment
docker-compose -f docker-compose.prod.yml up --build -d
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: localhost:5432

## 📁 Project Structure

```
Apartments/
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # React components
│   │   ├── lib/            # API utilities
│   │   └── types/          # TypeScript types
│   ├── Dockerfile          # Frontend Docker config
│   └── package.json
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── apartments/     # Apartment module
│   │   ├── database/       # Database config & seeding
│   │   └── main.ts         # Application entry
│   ├── Dockerfile          # Backend Docker config
│   └── package.json
├── docker-compose.yml       # Production compose
├── docker-compose.dev.yml   # Development compose
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## 🔧 API Endpoints

### Apartments
- `GET /apartments` - Get all apartments with pagination and filtering
- `GET /apartments/:id` - Get apartment by ID
- `POST /apartments` - Create new apartment
- `PATCH /apartments/:id` - Update apartment
- `DELETE /apartments/:id` - Delete apartment

### Query Parameters
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `search` - Search by name, number, or project
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `bedrooms` - Number of bedrooms
- `bathrooms` - Number of bathrooms
- `isAvailable` - Availability filter

## 🎨 Frontend Components

### Landing Page
- **HeroSection** - Auto-sliding apartment showcase
- **StatsSection** - Company statistics with animations
- **FeaturedProperties** - Carousel of featured apartments
- **SearchFilters** - Advanced search and filtering interface

### Apartment Display
- **ApartmentCard** - Individual apartment card component
- **ImageGallery** - Interactive image gallery with modal
- **SearchResults** - Paginated search results display

## 🗄️ Database Schema

### Apartments Table
- `id` - UUID primary key
- `unitName` - Apartment name
- `unitNumber` - Unit number
- `project` - Project/location name
- `description` - Property description
- `price` - Price in USD
- `bedrooms` - Number of bedrooms
- `bathrooms` - Number of bathrooms
- `area` - Square footage
- `floor` - Floor number
- `images` - Array of image URLs
- `amenities` - Array of amenities
- `isAvailable` - Availability status
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## 🚀 Deployment

### Docker Production
```bash
# Build and start production containers
docker-compose -f docker-compose.prod.yml up --build -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop containers
docker-compose -f docker-compose.prod.yml down
```

### Environment Variables
Create `.env` files for different environments:

#### Backend (.env)
```
NODE_ENV=production
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_USERNAME=apartments_user
DATABASE_PASSWORD=apartments_password
DATABASE_NAME=apartments_db
PORT=3001
```

#### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🧪 Development

### Running Tests
```bash
# Backend tests
cd backend
npm run test

# Frontend tests
cd frontend
npm run test
```

### Database Management
```bash
# Run migrations
docker exec apartments_backend_prod npm run migration:run

# Seed database
docker exec apartments_backend_prod npm run seed

# Reset database
docker exec apartments_backend_prod npm run migration:revert
```

## 📝 Available Scripts

### Backend
- `npm run start` - Start development server
- `npm run start:prod` - Start production server
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run migration:run` - Run database migrations
- `npm run seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- NestJS team for the robust backend framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icon set

---

**Happy Coding! 🚀**