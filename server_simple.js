const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const { body, validationResult, param } = require('express-validator');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Simple database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'db',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'devlearn_user',
    password: process.env.DB_PASSWORD || 'devlearn_password',
    database: process.env.DB_NAME || 'devlearn_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Create MySQL connection pool
const pool = mysql.createPool(dbConfig);

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-' + crypto.randomBytes(32).toString('hex');

// Middleware setup
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
}));

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // limit each IP to 20 auth requests per windowMs
    message: { error: 'יותר מדי ניסיונות התחברות, נסה שוב מאוחר יותר.' }
});

app.use('/api/register', authLimiter);
app.use('/api/login', authLimiter);

// Serve static files
app.use(express.static('public'));

// Validation middleware
const validateRegistration = [
    body('username')
        .isLength({ min: 3, max: 50 })
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('שם משתמש חייב להכיל 3-50 תווים באנגלית, מספרים או קו תחתון בלבד'),
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('כתובת אימייל לא תקינה'),
    body('password')
        .isLength({ min: 6, max: 128 })
        .matches(/^(?=.*[a-zA-Z]).{6,}$/)
        .withMessage('סיסמה חייבת להכיל לפחות 6 תווים עם אות אחת לפחות'),
    body('firstName').optional().trim().isLength({ min: 1, max: 100 }),
    body('lastName').optional().trim().isLength({ min: 1, max: 100 }),
    body('phone').optional().matches(/^05\d-?\d{7}$/).withMessage('מספר טלפון לא תקין')
];

const validateLogin = [
    body('usernameOrEmail').notEmpty().withMessage('שם משתמש או אימייל נדרש'),
    body('password').notEmpty().withMessage('סיסמה נדרשת')
];

// JWT Authentication Middleware
const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'נדרש טוקן גישה' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = { userId: decoded.userId };
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        res.status(403).json({ error: 'טוקן לא תקין' });
    }
};

// Helper functions
const generateJWT = (userId) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

const checkUserExists = async (username, email) => {
    const [users] = await pool.execute(
        'SELECT user_id, username, email FROM users WHERE (username = ? OR email = ?) AND deleted_at IS NULL',
        [username, email]
    );
    return users.length > 0 ? users[0] : null;
};

// Database connection test
async function testDbConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Connected to MySQL database successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        console.log('⚠️  Continuing without database connection...');
    }
}

// API Routes

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// User registration
app.post('/api/register', validateRegistration, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const firstError = errors.array()[0].msg;
            return res.status(400).json({ error: firstError });
        }

        const { username, email, password, firstName, lastName, phone } = req.body;

        // Check if user already exists
        const existingUser = await checkUserExists(username, email);
        if (existingUser) {
            if (existingUser.username === username) {
                return res.status(409).json({ error: 'שם המשתמש כבר תפוס' });
            }
            if (existingUser.email === email) {
                return res.status(409).json({ error: 'משתמש עם האימייל הזה כבר קיים במערכת' });
            }
        }

        // Hash password
        const saltRounds = 12;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Insert new user
        const [result] = await pool.execute(
            `INSERT INTO users (username, email, password_hash, first_name, last_name, phone) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [username, email, passwordHash, firstName || null, lastName || null, phone || null]
        );

        const userId = result.insertId;

        res.status(201).json({
            message: 'נרשמת בהצלחה!',
            user: {
                id: userId,
                username,
                email
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            if (error.message.includes('username')) {
                return res.status(409).json({ error: 'שם המשתמש כבר תפוס' });
            }
            if (error.message.includes('email')) {
                return res.status(409).json({ error: 'משתמש עם האימייל הזה כבר קיים במערכת' });
            }
        }
        
        res.status(500).json({ error: 'שגיאת שרת פנימית בעת ההרשמה' });
    }
});

// User login
app.post('/api/login', validateLogin, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const firstError = errors.array()[0].msg;
            return res.status(400).json({ error: firstError });
        }

        const { usernameOrEmail, password } = req.body;

        // Get user from database
        const [users] = await pool.execute(
            `SELECT user_id, username, email, password_hash, is_active, is_verified
             FROM users 
             WHERE (username = ? OR email = ?) AND deleted_at IS NULL`,
            [usernameOrEmail, usernameOrEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({ error: 'שם משתמש/אימייל או סיסמה שגויים' });
        }

        const user = users[0];

        // Check if account is active
        if (!user.is_active) {
            return res.status(401).json({ error: 'החשבון מושבת' });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatch) {
            return res.status(401).json({ error: 'שם משתמש/אימייל או סיסמה שגויים' });
        }

        // Generate JWT token
        const token = generateJWT(user.user_id);

        // Set HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(200).json({
            message: 'התחברת בהצלחה',
            token,
            user: {
                id: user.user_id,
                username: user.username,
                email: user.email,
                isVerified: user.is_verified
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'שגיאת שרת פנימית בעת ההתחברות' });
    }
});

// User logout
app.post('/api/logout', authenticateToken, async (req, res) => {
    try {
        res.clearCookie('token');
        res.status(200).json({ message: 'התנתקת בהצלחה' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: 'שגיאה בהתנתקות' });
    }
});

// Get user profile
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const [users] = await pool.execute(
            `SELECT user_id, username, email, first_name, last_name, phone, is_verified, created_at
             FROM users
             WHERE user_id = ? AND deleted_at IS NULL`,
            [req.user.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'משתמש לא נמצא' });
        }

        const user = users[0];

        res.status(200).json({
            user: {
                id: user.user_id,
                username: user.username,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                phone: user.phone,
                isVerified: user.is_verified,
                createdAt: user.created_at
            }
        });

    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ error: 'שגיאה בטעינת הפרופיל' });
    }
});

// Serve course content
app.get('/api/courses/:course', authenticateToken, [
    param('course').isIn(['docker', 'git', 'python', 'linux', 'testing', 'cicd', 'devops', 'cloud-computing'])
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: 'קורס לא תקין' });
        }

        const { course } = req.params;
        const filePath = path.join(__dirname, course, 'index.md');
        
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.send(content);
        } catch (error) {
            console.error(`Error reading course file: ${filePath}`, error);
            res.status(404).json({ error: 'תוכן הקורס לא נמצא' });
        }
        
    } catch (error) {
        console.error('Course access error:', error);
        res.status(500).json({ error: 'שגיאה בטעינת הקורס' });
    }
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch-all handler
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handling
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ 
        error: 'שגיאת שרת פנימית'
    });
});

// Handle 404 errors
app.use((req, res) => {
    res.status(404).json({ error: 'הנתיב לא נמצא' });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`🚀 DevLearn Hub server running on port ${PORT}`);
    console.log(`📚 Access the website at http://localhost:${PORT}`);
    console.log(`🗄️  Database management at http://localhost:8080`);
    
    // Test database connection
    setTimeout(testDbConnection, 2000);
});

// Handle server errors
server.on('error', (error) => {
    console.error('Server error:', error);
});

module.exports = app;
