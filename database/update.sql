-- Update existing users table to add phone column
USE devlearn_db;

-- Add phone column if it doesn't exist
ALTER TABLE users ADD COLUMN phone VARCHAR(20);

-- Show table structure
DESCRIBE users;
