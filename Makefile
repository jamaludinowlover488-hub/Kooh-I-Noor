.PHONY: help setup up down logs clean restart test build deploy migrate seed

help:
	@echo "UMKM SaaS Platform - Makefile Commands"
	@echo ""
	@echo "Development:"
	@echo "  make setup      - Setup project (install dependencies, create .env)"
	@echo "  make up         - Start Docker containers"
	@echo "  make down       - Stop Docker containers"
	@echo "  make logs       - View Docker logs"
	@echo "  make restart    - Restart Docker containers"
	@echo ""
	@echo "Database:"
	@echo "  make migrate    - Run database migrations"
	@echo "  make seed       - Seed development data"
	@echo "  make db-reset   - Reset database (⚠️ deletes all data)"
	@echo ""
	@echo "Testing:"
	@echo "  make test       - Run tests"
	@echo "  make test-cov   - Run tests with coverage"
	@echo "  make test-e2e   - Run E2E tests"
	@echo ""
	@echo "Production:"
	@echo "  make build      - Build production images"
	@echo "  make deploy     - Deploy to production"

setup:
	@echo "📦 Setting up project..."
	@cp .env.example .env
	@cp backend/.env.example backend/.env
	@cp frontend/.env.local.example frontend/.env.local 2>/dev/null || true
	@echo "✅ Copied environment files"
	@cd backend && npm install
	@cd frontend && npm install
	@echo "✅ Installed dependencies"

up:
	@echo "🚀 Starting Docker containers..."
	docker-compose up -d
	@echo "✅ Containers started"
	@echo ""
	@echo "Services:"
	@echo "  Backend:   http://localhost:3000/api/v1"
	@echo "  Frontend:  http://localhost:3001"
	@echo "  Postgres:  localhost:5432"
	@echo "  Redis:     localhost:6379"

down:
	@echo "🛑 Stopping Docker containers..."
	docker-compose down
	@echo "✅ Containers stopped"

logs:
	docker-compose logs -f

restart:
	@echo "🔄 Restarting Docker containers..."
	docker-compose restart
	@echo "✅ Containers restarted"

clean:
	@echo "🧹 Cleaning up..."
	docker-compose down -v
	@echo "✅ Cleaned up"

migrate:
	@echo "📊 Running database migrations..."
	cd backend && npm run migration:run
	@echo "✅ Migrations completed"

seed:
	@echo "🌱 Seeding database..."
	cd backend && npm run seed
	@echo "✅ Database seeded"

db-reset:
	@echo "⚠️  WARNING: This will delete all database data!"
	@read -p "Are you sure? [y/N] " -n 1 -r; \
	echo; \
	if [[ $$REPLY =~ ^[Yy]$$ ]]; then \
		docker-compose exec postgres dropdb -U postgres umkm_saas_dev; \
		docker-compose exec postgres createdb -U postgres umkm_saas_dev; \
		echo "✅ Database reset"; \
	fi

test:
	@echo "🧪 Running tests..."
	cd backend && npm run test
	@echo "✅ Tests completed"

test-cov:
	@echo "🧪 Running tests with coverage..."
	cd backend && npm run test:cov
	@echo "✅ Coverage report generated"

test-e2e:
	@echo "🧪 Running E2E tests..."
	cd backend && npm run test:e2e
	@echo "✅ E2E tests completed"

build:
	@echo "🏗️  Building production images..."
	docker-compose build --no-cache
	@echo "✅ Images built"

deploy:
	@echo "🚀 Deploying to production..."
	@echo "Deploy script not yet implemented"
	@echo "Please use: railway up or render-deploy"

.DEFAULT_GOAL := help
