# 🚀 UMKM Central Hub - All-in-One Business Management SaaS

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development without Docker)
- PostgreSQL 15+ (if running without Docker)
- Redis 7+ (if running without Docker)

### Setup with Docker (Recommended)

```bash
# 1. Clone repository
git clone https://github.com/jamaludinowlover488-hub/Kooh-I-Noor.git
cd Kooh-I-Noor

# 2. Copy environment files
cp .env.example .env
cp backend/.env.example backend/.env

# 3. Start Docker containers
make setup  # Install dependencies
make up     # Start containers

# 4. Run migrations
make migrate

# 5. Seed sample data (optional)
make seed
```

### Services URLs
- **Backend API:** http://localhost:3000/api/v1
- **Frontend:** http://localhost:3001
- **Database:** localhost:5432
- **Redis:** localhost:6379

### Health Check

```bash
# Check backend
curl http://localhost:3000/api/v1/health

# Check frontend
curl http://localhost:3001
```

## Development

### Available Commands

```bash
# View all commands
make help

# Start development
make up

# Stop development
make down

# View logs
make logs

# Run tests
make test

# Run tests with coverage
make test-cov

# Reset database
make db-reset

# Seed database
make seed
```

### Local Development (without Docker)

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run start:dev

# Frontend (in another terminal)
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

## Architecture

### Backend (NestJS)
- **Framework:** NestJS 10
- **Language:** TypeScript
- **Database:** PostgreSQL 15
- **Cache:** Redis 7
- **Authentication:** JWT + 2FA (optional)

### Frontend (Next.js)
- **Framework:** Next.js 14
- **UI:** shadcn/ui + Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** React Query

### Infrastructure
- **Containerization:** Docker
- **Orchestration:** Docker Compose
- **CI/CD:** GitHub Actions (coming soon)
- **Hosting:** Railway.app / Render.com

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── businesses/
│   │   │   ├── products/
│   │   │   ├── inventory/
│   │   │   ├── customers/
│   │   │   └── invoices/
│   │   ├── database/
│   │   ├── main.ts
│   │   └── app.module.ts
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   └── styles/
│   ├── package.json
│   ├── Dockerfile
│   └── .env.local.example
├── docker-compose.yml
├── Makefile
└── README.md
```

## API Documentation

### Authentication

**Register**
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "owner@business.com",
  "password": "SecurePassword123!",
  "fullName": "Business Owner",
  "businessName": "My Business"
}

Response:
{
  "user": {
    "id": "uuid",
    "email": "owner@business.com",
    "fullName": "Business Owner"
  },
  "business": {
    "id": "uuid",
    "businessName": "My Business"
  },
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token",
  "expiresIn": 86400
}
```

**Login**
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "owner@business.com",
  "password": "SecurePassword123!"
}

Response:
{
  "user": {
    "id": "uuid",
    "email": "owner@business.com",
    "fullName": "Business Owner",
    "role": "admin"
  },
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token",
  "expiresIn": 86400
}
```

**Get Current User**
```bash
GET /api/v1/auth/me
Authorization: Bearer {accessToken}

Response:
{
  "user": {
    "id": "uuid",
    "email": "owner@business.com",
    "fullName": "Business Owner",
    "role": "admin"
  },
  "business": {
    "id": "uuid",
    "businessName": "My Business",
    "currency": "IDR"
  }
}
```

## Testing

```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## Deployment

### Railway.app

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### Render.com

1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy

## Troubleshooting

### Database connection error
```bash
# Check if PostgreSQL is running
docker-compose logs postgres

# Reset database
make db-reset
```

### Port already in use
```bash
# Check what's using the port
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Docker permission denied
```bash
# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

## Contributing

1. Create feature branch: `git checkout -b feat/amazing-feature`
2. Commit changes: `git commit -m 'feat: Add amazing feature'`
3. Push to branch: `git push origin feat/amazing-feature`
4. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

- Documentation: https://docs.umkm-hub.local
- Issues: https://github.com/jamaludinowlover488-hub/Kooh-I-Noor/issues
- Discussions: https://github.com/jamaludinowlover488-hub/Kooh-I-Noor/discussions

---

**UMKM Central Hub** - Making business management simple & affordable for Indonesian SMEs 🇮🇩
