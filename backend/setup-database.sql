-- Synergy Database Setup Script
-- Run this script in MySQL to create the database and user

-- Create database
CREATE DATABASE IF NOT EXISTS synergy_db;

-- Create user (optional - you can use root user)
-- CREATE USER IF NOT EXISTS 'synergy_user'@'localhost' IDENTIFIED BY 'synergy_password';

-- Grant privileges (if using dedicated user)
-- GRANT ALL PRIVILEGES ON synergy_db.* TO 'synergy_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Use the database
USE synergy_db;

-- Show confirmation
SELECT 'Database synergy_db created successfully!' as Status;





