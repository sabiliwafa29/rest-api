-- Database Setup Script for REST API with NestJS

-- Create database
CREATE DATABASE IF NOT EXISTS rest_api_db;

-- Use the database
USE rest_api_db;

-- Show tables (after running the application, TypeORM will auto-create these tables)
-- Note: Run this script first, then start your NestJS application
-- The application will automatically create the users and posts tables

-- Optional: Create a test user manually (password: password123 - hashed with bcrypt)
-- You can use the /auth/register endpoint instead

-- To verify tables were created:
-- SHOW TABLES;

-- To view table structure:
-- DESCRIBE users;
-- DESCRIBE posts;

-- To view all data:
-- SELECT * FROM users;
-- SELECT * FROM posts;
