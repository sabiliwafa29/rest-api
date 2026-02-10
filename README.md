# REST API with NestJS - MySQL & JWT Authentication

Sebuah aplikasi REST API sederhana yang dibangun dengan NestJS, TypeScript, MySQL database, dan JWT authentication.

## 📋 Table of Contents

- [Fitur](#fitur)
- [Arsitektur & Design Pattern](#arsitektur--design-pattern)
- [Prerequisites](#prerequisites)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Testing](#testing)
- [Dokumentasi API](#dokumentasi-api)
- [Struktur Database](#struktur-database)
- [Endpoint API](#endpoint-api)

## ✨ Fitur

- ✅ **2 CRUD Operations yang Saling Berkaitan**: Users dan Posts (One-to-Many relationship)
- ✅ **MySQL Database**: Menggunakan TypeORM untuk database management
- ✅ **JWT Authentication**: Secure authentication menggunakan JSON Web Tokens
- ✅ **E2E Testing**: Comprehensive testing untuk authentication dan API endpoints
- ✅ **Swagger Documentation**: API documentation otomatis dengan Swagger UI
- ✅ **Input Validation**: Validasi input menggunakan class-validator
- ✅ **Error Handling**: Proper error handling and HTTP status codes

## 🏗️ Arsitektur & Design Pattern

### **Modular/Layered Architecture Pattern**

Aplikasi ini menggunakan **Modular Layered Architecture** pattern yang merupakan best practice dalam NestJS development. Berikut alasan mengapa pattern ini dipilih:

#### **1. Module-Based Organization** 📦

Setiap feature (Users, Posts, Auth) dipisahkan menjadi module yang independen:

```
src/
├── auth/           # Authentication module
├── users/          # Users module
├── posts/          # Posts module
├── entities/       # Database entities (shared)
└── main.ts         # Application entry point
```

**Keuntungan:**
- **Separation of Concerns**: Setiap module memiliki tanggung jawab yang jelas
- **Scalability**: Mudah menambahkan feature baru tanpa mengubah code yang ada
- **Reusability**: Module dapat di-reuse atau di-import ke module lain
- **Team Collaboration**: Tim dapat bekerja pada module yang berbeda tanpa konflik

#### **2. Layered Architecture** 🏢

Setiap module mengikuti struktur layer yang konsisten:

```
module/
├── dto/                # Data Transfer Objects (Validation layer)
├── entities/           # Database models (Data layer)
├── module.controller.ts # Controller layer (Presentation)
├── module.service.ts   # Service layer (Business logic)
└── module.module.ts    # Module definition
```

**Layer Responsibilities:**

1. **Controller Layer (`*.controller.ts`)**
   - Menerima HTTP requests
   - Validasi input menggunakan DTOs
   - Mengembalikan HTTP responses
   - Tidak mengandung business logic

2. **Service Layer (`*.service.ts`)**
   - Mengandung semua business logic
   - Berinteraksi dengan database melalui repositories
   - Dapat di-inject ke layer lain (testable)

3. **Data Transfer Objects (`dto/`)**
   - Validasi input data
   - Type safety
   - Documentation (Swagger)

4. **Entities (`entities/`)**
   - Database schema definition
   - Relationships antar tables
   - TypeORM decorators

**Keuntungan:**
- **Maintainability**: Code mudah dipahami dan di-maintain
- **Testability**: Setiap layer dapat ditest secara terpisah
- **Clear Dependencies**: Dependency flow yang jelas (Controller → Service → Repository)
- **Single Responsibility**: Setiap layer punya satu tanggung jawab

#### **3. Dependency Injection** 💉

NestJS menggunakan Dependency Injection pattern untuk mengelola dependencies:

```typescript
@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}
}
```

**Keuntungan:**
- **Loose Coupling**: Components tidak bergantung langsung satu sama lain
- **Easy Testing**: Mudah untuk mock dependencies dalam unit tests
- **Flexibility**: Mudah mengganti implementation tanpa mengubah consuming code

#### **4. Repository Pattern** 🗄️

Menggunakan TypeORM Repository pattern untuk database operations:

```typescript
@InjectRepository(User)
private usersRepository: Repository<User>
```

**Keuntungan:**
- **Abstraction**: Business logic tidak perlu tahu detail database operations
- **Consistency**: Operasi database yang konsisten
- **Type Safety**: TypeScript types untuk query results

#### **5. Guard Pattern untuk Authorization** 🔐

Menggunakan Guards untuk protect routes yang memerlukan authentication:

```typescript
@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostsController { }
```

**Keuntungan:**
- **Reusable**: Guard dapat digunakan di multiple endpoints
- **Declarative**: Mudah dibaca dan dipahami
- **Centralized**: Authentication logic terpusat

### **Why This Pattern?** 🤔

1. **Industry Standard**: Pattern ini adalah best practice yang digunakan di enterprise applications
2. **Framework Support**: NestJS dirancang khusus untuk pattern ini
3. **Scalable**: Mudah untuk scale aplikasi dari small ke large projects
4. **Developer Experience**: Struktur yang familiar untuk developers yang datang dari Angular/Spring Boot
5. **Maintainable**: Code organization yang jelas membuat maintenance lebih mudah
6. **Testable**: Architecture memudahkan untuk menulis unit dan integration tests

## 📦 Prerequisites

- Node.js (v16 atau lebih tinggi)
- MySQL (v5.7 atau lebih tinggi)
- npm atau yarn

## 🚀 Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd rest-api
```

2. Install dependencies:
```bash
npm install
```

## ⚙️ Konfigurasi

1. Buat database MySQL:
```sql
CREATE DATABASE rest_api_db;
```

2. Copy file `.env.example` menjadi `.env`:
```bash
copy .env.example .env
```

3. Update konfigurasi di file `.env`:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=rest_api_db

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=1d

# Application Configuration
PORT=3000
NODE_ENV=development
```

## 🏃 Menjalankan Aplikasi

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

### E2E Test untuk JWT Authentication
```bash
npm run test:e2e -- auth.e2e-spec
```

## 📚 Dokumentasi API

Setelah menjalankan aplikasi, akses Swagger documentation di:
```
http://localhost:3000/api/docs
```

Swagger UI menyediakan:
- Interactive API documentation
- Try out endpoints langsung dari browser
- Request/Response schemas
- Authentication testing

### Dokumentasi Postman

Import collection `postman_collection.json` ke Postman untuk testing API.

## 🗄️ Struktur Database

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  fullName VARCHAR(255),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Posts Table
```sql
CREATE TABLE posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  isPublished BOOLEAN DEFAULT TRUE,
  userId INT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### Relationship
- **One-to-Many**: Satu User dapat memiliki banyak Posts
- **Cascade Delete**: Jika User dihapus, semua Posts miliknya akan dihapus

## 🔌 Endpoint API

### Authentication

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john_doe",
  "password": "password123",
  "fullName": "John Doe"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "username": "john_doe",
    "fullName": "John Doe"
  }
}
```

### Users (Protected - Requires JWT Token)

#### Get All Users
```http
GET /users
Authorization: Bearer <access_token>
```

#### Get Current User
```http
GET /users/me
Authorization: Bearer <access_token>
```

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <access_token>
```

#### Update User
```http
PATCH /users/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "fullName": "John Doe Updated"
}
```

#### Delete User
```http
DELETE /users/:id
Authorization: Bearer <access_token>
```

### Posts (Protected - Requires JWT Token)

#### Create Post
```http
POST /posts
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is the content of my first post.",
  "isPublished": true
}
```

#### Get All Posts
```http
GET /posts
Authorization: Bearer <access_token>
```

#### Get Posts by User
```http
GET /posts/user/:userId
Authorization: Bearer <access_token>
```

#### Get Post by ID
```http
GET /posts/:id
Authorization: Bearer <access_token>
```

#### Update Post (Only owner can update)
```http
PATCH /posts/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Post (Only owner can delete)
```http
DELETE /posts/:id
Authorization: Bearer <access_token>
```

## 🔐 Security Features

1. **Password Hashing**: Passwords di-hash menggunakan bcrypt
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: Semua input divalidasi menggunakan class-validator
4. **CORS Enabled**: Cross-Origin Resource Sharing support
5. **Authorization**: Users hanya bisa update/delete posts milik mereka sendiri

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: MySQL
- **ORM**: TypeORM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest & Supertest

## 📝 License

MIT

## 👨‍💻 Author

Your Name
