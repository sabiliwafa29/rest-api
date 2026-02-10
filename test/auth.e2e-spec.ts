import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Authentication (e2e)', () => {
    let app: INestApplication;
    let accessToken: string;
    const testUser = {
        email: `test${Date.now()}@example.com`,
        username: `testuser${Date.now()}`,
        password: 'password123',
        fullName: 'Test User',
    };

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(
            new ValidationPipe({
                whitelist: true,
                forbidNonWhitelisted: true,
                transform: true,
            }),
        );
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    describe('/auth/register (POST)', () => {
        it('should register a new user', () => {
            return request(app.getHttpServer())
                .post('/auth/register')
                .send(testUser)
                .expect(201)
                .expect((res) => {
                    expect(res.body).toHaveProperty('access_token');
                    expect(res.body).toHaveProperty('user');
                    expect(res.body.user.email).toBe(testUser.email);
                    expect(res.body.user.username).toBe(testUser.username);
                    accessToken = res.body.access_token;
                });
        });

        it('should not register user with duplicate email', () => {
            return request(app.getHttpServer())
                .post('/auth/register')
                .send(testUser)
                .expect(409);
        });

        it('should not register user with invalid email', () => {
            return request(app.getHttpServer())
                .post('/auth/register')
                .send({
                    email: 'invalid-email',
                    username: 'testuser',
                    password: 'password123',
                })
                .expect(400);
        });

        it('should not register user with short password', () => {
            return request(app.getHttpServer())
                .post('/auth/register')
                .send({
                    email: 'test2@example.com',
                    username: 'testuser2',
                    password: '12345',
                })
                .expect(400);
        });
    });

    describe('/auth/login (POST)', () => {
        it('should login with valid credentials', () => {
            return request(app.getHttpServer())
                .post('/auth/login')
                .send({
                    email: testUser.email,
                    password: testUser.password,
                })
                .expect(200)
                .expect((res) => {
                    expect(res.body).toHaveProperty('access_token');
                    expect(res.body).toHaveProperty('user');
                    expect(res.body.access_token).toBeDefined();
                });
        });

        it('should not login with invalid email', () => {
            return request(app.getHttpServer())
                .post('/auth/login')
                .send({
                    email: 'nonexistent@example.com',
                    password: 'password123',
                })
                .expect(401);
        });

        it('should not login with wrong password', () => {
            return request(app.getHttpServer())
                .post('/auth/login')
                .send({
                    email: testUser.email,
                    password: 'wrongpassword',
                })
                .expect(401);
        });
    });

    describe('JWT Token Authentication', () => {
        it('should access protected route with valid token', () => {
            return request(app.getHttpServer())
                .get('/users/me')
                .set('Authorization', `Bearer ${accessToken}`)
                .expect(200)
                .expect((res) => {
                    expect(res.body).toHaveProperty('email');
                    expect(res.body.email).toBe(testUser.email);
                });
        });

        it('should not access protected route without token', () => {
            return request(app.getHttpServer()).get('/users/me').expect(401);
        });

        it('should not access protected route with invalid token', () => {
            return request(app.getHttpServer())
                .get('/users/me')
                .set('Authorization', 'Bearer invalid-token')
                .expect(401);
        });

        it('should create a post with valid token', () => {
            return request(app.getHttpServer())
                .post('/posts')
                .set('Authorization', `Bearer ${accessToken}`)
                .send({
                    title: 'Test Post',
                    content: 'This is a test post content',
                    isPublished: true,
                })
                .expect(201)
                .expect((res) => {
                    expect(res.body).toHaveProperty('id');
                    expect(res.body.title).toBe('Test Post');
                    expect(res.body.content).toBe('This is a test post content');
                });
        });

        it('should not create a post without token', () => {
            return request(app.getHttpServer())
                .post('/posts')
                .send({
                    title: 'Test Post',
                    content: 'This is a test post content',
                })
                .expect(401);
        });
    });
});
