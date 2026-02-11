# REST API with NestJS - MySQL & JWT Authentication

Simple REST API menggunakan NestJS, TypeScript, MySQL, dan JWT Authentication.

## Fitur

- ✅ CRUD Users & Posts (relasi One-to-Many)
- ✅ MySQL Database dengan TypeORM
- ✅ JWT Authentication
- ✅ E2E Testing untuk authentication
- ✅ Swagger API Documentation
- ✅ Input Validation

## Tech Stack

- **Framework**: NestJS + TypeScript
- **Database**: MySQL + TypeORM
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest + Supertest

## Quick Start

### 1. Prerequisites
- Node.js v16+
- MySQL v5.7+

### 2. Setup Database
```sql
CREATE DATABASE rest_api_db;
```

### 3. Install & Configure
```bash
npm install
cp .env.example .env
# Edit .env dengan MySQL credentials anda
```

### 4. Run
```bash
npm run start:dev
```

Aplikasi berjalan di `http://localhost:3000`  
Swagger docs: `http://localhost:3000/api/docs`

## Environment Variables

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=rest_api_db

JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d

PORT=3000
```

## API Endpoints

### Authentication (Public)
```
POST /auth/register - Register user
POST /auth/login    - Login user
```

### Users (Protected)
```
GET    /users     - Get all users
GET    /users/me  - Get current user
GET    /users/:id - Get user by ID
PATCH  /users/:id - Update user
DELETE /users/:id - Delete user
```

### Posts (Protected)
```
POST   /posts          - Create post
GET    /posts          - Get all posts
GET    /posts/user/:id - Get posts by user
GET    /posts/:id      - Get post by ID
PATCH  /posts/:id      - Update post (owner only)
DELETE /posts/:id      - Delete post (owner only)
```

## Testing

```bash
npm run test:e2e              # Run all E2E tests
npm run test:e2e -- auth      # Run auth tests only
npm run test                  # Run unit tests
```

## Dokumentasi API

### 1. Swagger UI (Recommended)
Buka `http://localhost:3000/api/docs`
- Interactive documentation
- Try endpoints langsung
- Auto token management

### 2. Postman Collection
Import `postman_collection.json` dengan environment:
- `base_url`: http://localhost:3000
- Tokens auto-saved setelah login/register

## Arsitektur Pattern: Modular/Layered Architecture

### Struktur Project
```
src/
├── auth/       # Authentication module
├── users/      # Users CRUD module
├── posts/      # Posts CRUD module
├── entities/   # Database entities
└── main.ts     # Entry point
```

### Layer Pattern
```
Controller → Service → Repository → Database
```

### Kenapa Pattern Ini?

**1. Modular Organization**
- Setiap feature dalam module terpisah
- Easy to scale dan maintain
- Clear separation of concerns

**2. Layered Structure**
- **Controller**: Handle HTTP requests
- **Service**: Business logic
- **Repository**: Database operations
- **Entity**: Database schema

**3. Dependency Injection**
- Loose coupling antar components
- Easy testing dengan mocks
- Reusable services

**4. Keuntungan**
- ✅ Scalable - mudah tambah feature baru
- ✅ Maintainable - code terorganisir rapi
- ✅ Testable - tiap layer bisa ditest terpisah
- ✅ Industry standard - best practice NestJS

## Database Schema

### Users Table
```
id, email (unique), username, password (hashed), 
fullName, createdAt, updatedAt
```

### Posts Table
```
id, title, content, isPublished, userId (FK),
createdAt, updatedAt
```

**Relasi**: One User → Many Posts (cascade delete)

## Security

- ✅ Password hashing dengan bcrypt
- ✅ JWT token authentication
- ✅ Input validation
- ✅ Owner-only authorization untuk posts
- ✅ SQL injection prevention (TypeORM)
- ✅ CORS enabled

## Example Usage

### 1. Register & Get Token
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "user123",
    "password": "password123",
    "fullName": "User Name"
  }'
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUz...",
  "user": { "id": 1, "email": "user@example.com", ... }
}
```

### 2. Use Token untuk Protected Route
```bash
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Create Post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Post",
    "content": "Post content here",
    "isPublished": true
  }'
```

## Commands

```bash
npm run start:dev    # Development mode
npm run build        # Build production
npm run start:prod   # Production mode
npm run test:e2e     # E2E tests
npm run test         # Unit tests
npm run test:cov     # Test coverage
```

## File Penting

- `SETUP_GUIDE.md` - Detailed setup & testing guide
- `PROJECT_SUMMARY.md` - Completion checklist
- `ARCHITECTURE.md` - Visual architecture diagrams
- `postman_collection.json` - Postman API collection
- `database-setup.sql` - Database setup script

## License

MIT
