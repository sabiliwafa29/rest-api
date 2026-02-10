# Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│  (Browser / Postman / Mobile App / Frontend Application)        │
└────────────────┬────────────────────────────────────────────────┘
                 │
                 │ HTTP Requests
                 │
                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      NestJS Application                          │
│                     (Port 3000)                                  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Main.ts (Entry Point)                   │ │
│  │  - CORS Configuration                                      │ │
│  │  - Global Validation Pipe                                 │ │
│  │  - Swagger Documentation Setup                            │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                      │
│                           ▼                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    App Module (Root)                       │ │
│  │  - Configuration Module (Environment Variables)            │ │
│  │  - TypeORM Module (Database Connection)                   │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                      │
│         ┌─────────────────┼─────────────────┐                  │
│         │                 │                 │                   │
│         ▼                 ▼                 ▼                   │
│  ┌──────────┐      ┌──────────┐      ┌──────────┐             │
│  │   Auth   │      │  Users   │      │  Posts   │             │
│  │  Module  │      │  Module  │      │  Module  │             │
│  └──────────┘      └──────────┘      └──────────┘             │
│                                                                  │
└──────────────────────────┬───────────────────────────────────────┘
                           │
                           │ Database Queries
                           │
                           ▼
              ┌─────────────────────────┐
              │     MySQL Database      │
              │     (rest_api_db)       │
              │                         │
              │  ┌──────────────────┐   │
              │  │  users table     │   │
              │  └──────────────────┘   │
              │           │              │
              │           │ 1:N          │
              │           │              │
              │  ┌──────────────────┐   │
              │  │  posts table     │   │
              │  │  (FK: userId)    │   │
              │  └──────────────────┘   │
              └─────────────────────────┘
```

## Module Architecture (Layered Pattern)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Auth Module                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Controller Layer (auth.controller.ts)                          │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  POST /auth/register  →  RegisterDto validation        │    │
│  │  POST /auth/login     →  LoginDto validation           │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Service Layer (auth.service.ts)                                │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - User registration logic                             │    │
│  │  - Password hashing (bcrypt)                           │    │
│  │  - User authentication                                 │    │
│  │  - JWT token generation                                │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Strategy Layer (jwt.strategy.ts)                               │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - JWT token validation                                │    │
│  │  - Extract user from token                             │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  Guard Layer (jwt-auth.guard.ts)                                │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - Protect routes                                      │    │
│  │  - Verify JWT token on requests                        │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────┐
│                        Users Module                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Controller Layer (users.controller.ts)                         │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  GET    /users           (Protected by JWT)            │    │
│  │  GET    /users/me        (Protected by JWT)            │    │
│  │  GET    /users/:id       (Protected by JWT)            │    │
│  │  PATCH  /users/:id       (Protected by JWT)            │    │
│  │  DELETE /users/:id       (Protected by JWT)            │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Service Layer (users.service.ts)                               │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - CRUD operations                                     │    │
│  │  - Business logic                                      │    │
│  │  - Validation (duplicate check)                        │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Entity Layer (user.entity.ts)                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  User {                                                │    │
│  │    id, email, username, password,                      │    │
│  │    fullName, createdAt, updatedAt                      │    │
│  │    @OneToMany posts                                    │    │
│  │  }                                                     │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  DTO Layer (dto/update-user.dto.ts)                            │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - Input validation                                    │    │
│  │  - Type safety                                         │    │
│  │  - Swagger documentation                               │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────┐
│                        Posts Module                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Controller Layer (posts.controller.ts)                         │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  POST   /posts              (Protected by JWT)         │    │
│  │  GET    /posts              (Protected by JWT)         │    │
│  │  GET    /posts/user/:id     (Protected by JWT)         │    │
│  │  GET    /posts/:id          (Protected by JWT)         │    │
│  │  PATCH  /posts/:id          (Protected by JWT + Owner) │    │
│  │  DELETE /posts/:id          (Protected by JWT + Owner) │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Service Layer (posts.service.ts)                               │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - CRUD operations                                     │    │
│  │  - Authorization checks (owner verification)           │    │
│  │  - Business logic                                      │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  Entity Layer (post.entity.ts)                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Post {                                                │    │
│  │    id, title, content, isPublished,                    │    │
│  │    userId, createdAt, updatedAt                        │    │
│  │    @ManyToOne user (FK)                                │    │
│  │  }                                                     │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  DTO Layer (dto/create-post.dto.ts, update-post.dto.ts)        │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  - Input validation                                    │    │
│  │  - Type safety                                         │    │
│  │  - Swagger documentation                               │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
┌──────────┐                                                    ┌──────────┐
│ Client   │                                                    │ Server   │
└────┬─────┘                                                    └────┬─────┘
     │                                                                │
     │  1. POST /auth/register                                        │
     │     { email, username, password, fullName }                    │
     ├───────────────────────────────────────────────────────────────►│
     │                                                                │
     │                                     2. Hash password (bcrypt)  │
     │                                     3. Save user to database   │
     │                                     4. Generate JWT token      │
     │                                                                │
     │  5. { access_token, user }                                     │
     │◄───────────────────────────────────────────────────────────────┤
     │                                                                │
     │  6. Store token in client                                      │
     │                                                                │
     │  7. POST /posts (with Bearer token in header)                  │
     │     Authorization: Bearer <access_token>                       │
     │     { title, content, isPublished }                            │
     ├───────────────────────────────────────────────────────────────►│
     │                                                                │
     │                                     8. Validate JWT token      │
     │                                     9. Extract user from token │
     │                                    10. Create post with userId │
     │                                                                │
     │  11. { post data with user info }                              │
     │◄───────────────────────────────────────────────────────────────┤
     │                                                                │
```

## Data Flow (Request → Response)

```
HTTP Request
     │
     ▼
┌─────────────────┐
│  Middleware     │  - CORS
│                 │  - Body Parser
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Guards         │  - JWT Auth Guard
│                 │  - Validate Token
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Pipes          │  - Validation Pipe
│                 │  - Transform DTO
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Controller     │  - Route Handler
│                 │  - Extract Params
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Service        │  - Business Logic
│                 │  - Data Processing
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Repository     │  - TypeORM
│                 │  - Database Query
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Database       │  - MySQL
│                 │  - Data Storage
└────────┬────────┘
         │
         ▼
Response sent back through the chain
```

## Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                      Security Stack                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Input Validation (class-validator)                      │
│     - Email format validation                               │
│     - Password minimum length                               │
│     - Required fields check                                 │
│     - Type validation                                       │
│                                                              │
│  2. Password Security (bcrypt)                              │
│     - Hash with salt (rounds: 10)                           │
│     - Never store plain passwords                           │
│     - Secure password comparison                            │
│                                                              │
│  3. JWT Authentication (Passport)                           │
│     - Token-based stateless auth                            │
│     - Configurable expiration                               │
│     - Secure secret key                                     │
│     - Bearer token in header                                │
│                                                              │
│  4. Authorization (Guards)                                  │
│     - Route protection                                      │
│     - Owner-only actions                                    │
│     - ForbiddenException for unauthorized                   │
│                                                              │
│  5. Database Security (TypeORM)                             │
│     - Parameterized queries (SQL injection prevention)      │
│     - Foreign key constraints                               │
│     - Data validation                                       │
│                                                              │
│  6. CORS (Cross-Origin Resource Sharing)                    │
│     - Controlled cross-origin requests                      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Testing Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      E2E Testing                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Test Suite: auth.e2e-spec.ts                               │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Registration Tests                                │    │
│  │  - Valid registration                              │    │
│  │  - Duplicate email rejection                       │    │
│  │  - Invalid email format                            │    │
│  │  - Short password rejection                        │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Login Tests                                       │    │
│  │  - Valid credentials                               │    │
│  │  - Invalid email                                   │    │
│  │  - Wrong password                                  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  JWT Token Tests                                   │    │
│  │  - Access with valid token                         │    │
│  │  - Reject without token                            │    │
│  │  - Reject invalid token                            │    │
│  │  - Create resource with token                      │    │
│  │  - Reject create without token                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Dependency Graph

```
AppModule
  │
  ├── ConfigModule (Global)
  │   └── Environment Variables
  │
  ├── TypeORM Module
  │   ├── User Entity
  │   └── Post Entity
  │
  ├── AuthModule
  │   ├── imports: [UsersModule, PassportModule, JwtModule]
  │   ├── controllers: [AuthController]
  │   └── providers: [AuthService, JwtStrategy]
  │
  ├── UsersModule
  │   ├── imports: [TypeORM.forFeature([User])]
  │   ├── controllers: [UsersController]
  │   ├── providers: [UsersService]
  │   └── exports: [UsersService]
  │
  └── PostsModule
      ├── imports: [TypeORM.forFeature([Post])]
      ├── controllers: [PostsController]
      └── providers: [PostsService]
```

---

**Key Architecture Principles:**
1. ✅ Separation of Concerns
2. ✅ Dependency Injection
3. ✅ Single Responsibility
4. ✅ Layered Architecture
5. ✅ Modular Design
6. ✅ Clean Code
7. ✅ Testability
8. ✅ Scalability
