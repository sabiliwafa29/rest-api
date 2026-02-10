# Panduan Lengkap Setup dan Testing

## Prerequisites

Pastikan sudah terinstall:
1. Node.js (v16+)
2. MySQL (v5.7+)
3. npm atau yarn

## Langkah-Langkah Setup

### 1. Setup Database

```sql
-- Buka MySQL client dan jalankan:
CREATE DATABASE rest_api_db;
```

Atau gunakan file `database-setup.sql`:
```bash
mysql -u root -p < database-setup.sql
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment

Edit file `.env` dan sesuaikan dengan konfigurasi MySQL Anda:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=        # Isi dengan password MySQL Anda
DB_NAME=rest_api_db

JWT_SECRET=super-secret-key-for-development-only
JWT_EXPIRES_IN=1d

PORT=3000
NODE_ENV=development
```

### 4. Build dan Jalankan Aplikasi

#### Development Mode (Recommended)
```bash
npm run start:dev
```

#### Production Build
```bash
npm run build
npm run start:prod
```

Aplikasi akan berjalan di: `http://localhost:3000`

### 5. Akses Dokumentasi API

Buka browser dan akses:
```
http://localhost:3000/api/docs
```

## Testing API

### Cara 1: Menggunakan Swagger UI (Paling Mudah)

1. Buka `http://localhost:3000/api/docs`
2. Klik endpoint `/auth/register`
3. Klik tombol "Try it out"
4. Isi body request:
   ```json
   {
     "email": "test@example.com",
     "username": "testuser",
     "password": "password123",
     "fullName": "Test User"
   }
   ```
5. Klik "Execute"
6. Copy `access_token` dari response
7. Klik tombol "Authorize" di bagian atas halaman
8. Paste token dengan format: `Bearer <access_token>`
9. Sekarang Anda bisa test semua endpoint yang memerlukan autentikasi

### Cara 2: Menggunakan Postman

1. Import file `postman_collection.json` ke Postman
2. Buat Environment baru di Postman dengan variable:
   - `base_url`: `http://localhost:3000`
   - `access_token`: (akan otomatis terisi setelah login/register)
   - `user_id`: (akan otomatis terisi setelah login/register)
   - `post_id`: (akan otomatis terisi setelah create post)

3. Jalankan request "Register" atau "Login"
4. Token akan otomatis tersimpan di environment variable
5. Test endpoint lainnya

### Cara 3: Menggunakan cURL

#### Register
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"username\":\"testuser\",\"password\":\"password123\",\"fullName\":\"Test User\"}"
```

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

#### Get Current User (requires token)
```bash
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

#### Create Post (requires token)
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE" \
  -d "{\"title\":\"My First Post\",\"content\":\"This is the content\",\"isPublished\":true}"
```

## Running Tests

### E2E Tests (Recommended)
```bash
npm run test:e2e
```

### Specific E2E Test untuk Authentication
```bash
npm run test:e2e -- auth.e2e-spec
```

### Unit Tests
```bash
npm run test
```

### Test Coverage
```bash
npm run test:cov
```

**Note**: Untuk E2E testing, pastikan database sudah running dan configured dengan benar di file `.env`

## Flow Testing Manual

### 1. Test Authentication Flow

1. **Register User Baru**
   - POST `/auth/register`
   - Dapat `access_token`

2. **Login dengan User yang Sama**
   - POST `/auth/login`
   - Dapat `access_token` yang baru

3. **Test Token Invalid**
   - GET `/users/me` tanpa token → Harus error 401
   - GET `/users/me` dengan token invalid → Harus error 401
   - GET `/users/me` dengan token valid → Sukses

### 2. Test CRUD Users

1. **Get Current User**
   - GET `/users/me` dengan token

2. **Get All Users**
   - GET `/users` dengan token

3. **Update User**
   - PATCH `/users/:id` dengan token dan body update

4. **Get User by ID**
   - GET `/users/:id` dengan token

### 3. Test CRUD Posts (dengan Relasi)

1. **Create Post**
   - POST `/posts` dengan token
   - Post akan otomatis ter-assign ke user yang login

2. **Get All Posts**
   - GET `/posts` dengan token
   - Akan muncul informasi user pembuat post

3. **Get Posts by User**
   - GET `/posts/user/:userId` dengan token

4. **Test Authorization**
   - Buat post dengan user A
   - Login dengan user B
   - Coba update/delete post user A dengan token user B
   - Harus error 403 Forbidden

5. **Update Own Post**
   - PATCH `/posts/:id` dengan token owner

6. **Delete Own Post**
   - DELETE `/posts/:id` dengan token owner

## Troubleshooting

### Error: Cannot connect to database
- Pastikan MySQL running
- Check konfigurasi di `.env` (host, port, username, password)
- Pastikan database `rest_api_db` sudah dibuat

### Error: Port 3000 already in use
- Ganti port di `.env`:
  ```env
  PORT=3001
  ```

### Error: JWT secret not configured
- Pastikan file `.env` ada dan berisi `JWT_SECRET`

### Error saat running tests
- Pastikan database running
- Pastikan tidak ada aplikasi lain yang running di port yang sama
- Try: `npm run test:e2e -- --detectOpenHandles`

## Project Structure

```
rest-api/
├── src/
│   ├── auth/                   # Authentication module
│   │   ├── dto/               # Data Transfer Objects
│   │   ├── guards/            # JWT Auth Guard
│   │   ├── strategies/        # JWT Strategy
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── users/                 # Users module
│   │   ├── dto/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── posts/                 # Posts module
│   │   ├── dto/
│   │   ├── posts.controller.ts
│   │   ├── posts.service.ts
│   │   └── posts.module.ts
│   ├── entities/              # Database entities
│   │   ├── user.entity.ts
│   │   └── post.entity.ts
│   ├── app.module.ts          # Root module
│   └── main.ts                # Application entry point
├── test/
│   ├── auth.e2e-spec.ts      # E2E tests for authentication
│   └── jest-e2e.json
├── .env                       # Environment configuration
├── .env.example              # Environment template
├── database-setup.sql        # Database setup script
├── postman_collection.json   # Postman API collection
├── README.md                 # Documentation
└── package.json
```

## Sample Data untuk Testing

### User 1
```json
{
  "email": "alice@example.com",
  "username": "alice",
  "password": "password123",
  "fullName": "Alice Smith"
}
```

### User 2
```json
{
  "email": "bob@example.com",
  "username": "bob",
  "password": "password123",
  "fullName": "Bob Jones"
}
```

### Post Sample
```json
{
  "title": "Introduction to NestJS",
  "content": "NestJS is a progressive Node.js framework for building efficient and scalable server-side applications.",
  "isPublished": true
}
```

## Best Practices yang Diimplementasikan

✅ **Separation of Concerns** - Setiap module terpisah dengan jelas
✅ **Dependency Injection** - Loose coupling antar components
✅ **DTO Validation** - Input validation dengan class-validator
✅ **Password Hashing** - Menggunakan bcrypt
✅ **JWT Authentication** - Secure token-based auth
✅ **Database Relations** - Proper foreign key relationships
✅ **Error Handling** - Proper HTTP status codes
✅ **API Documentation** - Auto-generated dengan Swagger
✅ **Environment Configuration** - Centralized config
✅ **Testing** - E2E tests untuk authentication

## Next Steps (Optional Improvements)

- [ ] Add refresh token functionality
- [ ] Implement role-based access control (RBAC)
- [ ] Add pagination untuk list endpoints
- [ ] Add search and filter functionality
- [ ] Implement rate limiting
- [ ] Add database migrations instead of synchronize
- [ ] Add logging with Winston
- [ ] Add Docker containerization
- [ ] Implement caching with Redis
- [ ] Add file upload functionality
