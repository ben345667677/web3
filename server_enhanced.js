const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const morgan = require('morgan');
const { body, validationResult, param } = require('express-validator');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const useragent = require('express-useragent');

// Load environment variables
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enhanced database configuration with connection pooling
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'devlearn_user',
    password: process.env.DB_PASSWORD || 'devlearn_password',
    database: process.env.DB_NAME || 'devlearn_db',
    waitForConnections: true,
    connectionLimit: 20,
    queueLimit: 0,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
    charset: 'utf8mb4',
    timezone: '+00:00'
};

// Create MySQL connection pool
const pool = mysql.createPool(dbConfig);

// JWT Secret with fallback
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production-' + crypto.randomBytes(32).toString('hex');

// Enhanced middleware setup
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            imgSrc: ["'self'", "data:", "https:"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
            connectSrc: ["'self'"]
        }
    },
    crossOriginEmbedderPolicy: false
}));

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

app.use(compression());
app.use(morgan('combined'));
app.use(cookieParser());
app.use(useragent.express());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Enhanced rate limiting
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // limit each IP to 1000 requests per windowMs
    message: { error: 'יותר מדי בקשות, נסה שוב מאוחר יותר.' },
    standardHeaders: true,
    legacyHeaders: false
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // limit each IP to 10 auth requests per windowMs
    message: { error: 'יותר מדי ניסיונות התחברות, נסה שוב מאוחר יותר.' },
    standardHeaders: true,
    legacyHeaders: false
});

const strictLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // 5 requests per minute for sensitive operations
    message: { error: 'יותר מדי בקשות רגישות, נסה שוב מאוחר יותר.' }
});

app.use('/api/', generalLimiter);
app.use('/api/register', authLimiter);
app.use('/api/login', authLimiter);
app.use('/api/reset-password', strictLimiter);

// Serve static files from public directory
app.use(express.static('public'));

// Enhanced validation middleware
const validateRegistration = [
    body('username')
        .isLength({ min: 3, max: 50 })
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('שם משתמש חייב להכיל 3-50 תווים באנגלית, מספרים או קו תחתון בלבד'),
    body('email')
        .isEmail()
        .normalizeEmail()
        .isLength({ max: 255 })
        .withMessage('כתובת אימייל לא תקינה'),
    body('password')
        .isLength({ min: 8, max: 128 })
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .withMessage('סיסמה חייבת להכיל לפחות 8 תווים עם אות גדולה, אות קטנה, מספר ותו מיוחד'),
    body('firstName')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .matches(/^[\u0590-\u05FFa-zA-Z\s]+$/)
        .withMessage('שם פרטי יכול להכיל רק אותיות בעברית או באנגלית'),
    body('lastName')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .matches(/^[\u0590-\u05FFa-zA-Z\s]+$/)
        .withMessage('שם משפחה יכול להכיל רק אותיות בעברית או באנגלית'),
    body('phone')
        .optional()
        .matches(/^05\d-?\d{7}$/)
        .withMessage('מספר טלפון לא תקין (דוגמה: 050-1234567)')
];

const validateLogin = [
    body('usernameOrEmail')
        .notEmpty()
        .withMessage('שם משתמש או אימייל נדרש'),
    body('password')
        .notEmpty()
        .withMessage('סיסמה נדרשת')
];

const validatePasswordReset = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('כתובת אימייל לא תקינה')
];

// Enhanced JWT Authentication Middleware
const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Access token required' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Check if session exists and is active
        const [sessions] = await pool.execute(
            'SELECT user_id, expires_at FROM user_sessions WHERE token_hash = ? AND is_active = TRUE',
            [crypto.createHash('sha256').update(token).digest('hex')]
        );

        if (sessions.length === 0) {
            return res.status(403).json({ error: 'Invalid session' });
        }

        if (new Date() > new Date(sessions[0].expires_at)) {
            // Deactivate expired session
            await pool.execute(
                'UPDATE user_sessions SET is_active = FALSE WHERE token_hash = ?',
                [crypto.createHash('sha256').update(token).digest('hex')]
            );
            return res.status(403).json({ error: 'Session expired' });
        }

        // Update last activity
        await pool.execute(
            'UPDATE user_sessions SET last_activity = CURRENT_TIMESTAMP WHERE token_hash = ?',
            [crypto.createHash('sha256').update(token).digest('hex')]
        );

        req.user = { userId: decoded.userId };
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        res.status(403).json({ error: 'Invalid token' });
    }
};

// Helper functions
const generateSecureToken = () => {
    return crypto.randomBytes(32).toString('hex');
};

const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

const generateJWT = (userId) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

const logUserAction = async (userId, action, details = {}, req = null) => {
    try {
        await pool.execute(
            'INSERT INTO system_logs (user_id, action, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)',
            [
                userId,
                action,
                JSON.stringify(details),
                req ? (req.ip || req.connection.remoteAddress) : null,
                req ? req.get('User-Agent') : null
            ]
        );
    } catch (error) {
        console.error('Logging error:', error);
    }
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
        console.log('⚠️  Continuing without database connection for development...');
    }
}

// API Routes

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        version: '2.0.0'
    });
});

// Enhanced user registration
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

        // Hash password with high cost
        const saltRounds = 14;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Insert new user
        const [result] = await pool.execute(
            `INSERT INTO users (username, email, password_hash, first_name, last_name, phone, password_changed_at) 
             VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
            [username, email, passwordHash, firstName || null, lastName || null, phone || null]
        );

        const userId = result.insertId;

        // Create default preferences
        await pool.execute(
            'INSERT INTO user_preferences (user_id) VALUES (?)',
            [userId]
        );

        // Generate email verification token
        const verificationToken = generateSecureToken();
        const tokenHash = hashToken(verificationToken);
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

        await pool.execute(
            'INSERT INTO email_verification_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)',
            [userId, tokenHash, expiresAt]
        );

        // Log registration
        await logUserAction(userId, 'user_registered', { username, email }, req);

        res.status(201).json({
            message: 'נרשמת בהצלחה! אימייל אימות נשלח לכתובת שלך',
            user: {
                id: userId,
                username,
                email,
                isVerified: false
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

// Enhanced user login
app.post('/api/login', validateLogin, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const firstError = errors.array()[0].msg;
            return res.status(400).json({ error: firstError });
        }

        const { usernameOrEmail, password } = req.body;

        // Get user from database (support both username and email)
        const [users] = await pool.execute(
            `SELECT user_id, username, email, password_hash, is_active, is_verified, 
                    login_attempts, locked_until, last_login
             FROM users 
             WHERE (username = ? OR email = ?) AND deleted_at IS NULL`,
            [usernameOrEmail, usernameOrEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({ error: 'שם משתמש/אימייל או סיסמה שגויים' });
        }

        const user = users[0];

        // Check if account is locked
        if (user.locked_until && new Date() < new Date(user.locked_until)) {
            const unlockTime = new Date(user.locked_until).toLocaleString('he-IL');
            return res.status(423).json({ 
                error: `החשבון נעול זמנית עד ${unlockTime} בגלל ניסיונות התחברות כושלים` 
            });
        }

        // Check if account is active
        if (!user.is_active) {
            return res.status(401).json({ error: 'החשבון מושבת' });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatch) {
            // Increment login attempts
            const newAttempts = user.login_attempts + 1;
            let lockUntil = null;
            
            if (newAttempts >= 5) {
                lockUntil = new Date(Date.now() + 30 * 60 * 1000); // Lock for 30 minutes
            }

            await pool.execute(
                'UPDATE users SET login_attempts = ?, locked_until = ? WHERE user_id = ?',
                [newAttempts, lockUntil, user.user_id]
            );

            await logUserAction(user.user_id, 'failed_login_attempt', { attempts: newAttempts }, req);

            return res.status(401).json({ error: 'שם משתמש/אימייל או סיסמה שגויים' });
        }

        // Reset login attempts and update last login
        await pool.execute(
            `UPDATE users SET 
                login_attempts = 0, 
                locked_until = NULL, 
                last_login = CURRENT_TIMESTAMP,
                last_login_ip = ?
             WHERE user_id = ?`,
            [req.ip || req.connection.remoteAddress, user.user_id]
        );

        // Generate JWT token
        const token = generateJWT(user.user_id);
        const tokenHash = hashToken(token);

        // Create session record
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        const deviceInfo = {
            browser: req.useragent.browser,
            version: req.useragent.version,
            os: req.useragent.os,
            platform: req.useragent.platform,
            isMobile: req.useragent.isMobile,
            isDesktop: req.useragent.isDesktop
        };

        await pool.execute(
            `INSERT INTO user_sessions 
             (user_id, token_hash, device_info, ip_address, user_agent, expires_at) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                user.user_id,
                tokenHash,
                JSON.stringify(deviceInfo),
                req.ip || req.connection.remoteAddress,
                req.get('User-Agent'),
                expiresAt
            ]
        );

        // Log successful login
        await logUserAction(user.user_id, 'successful_login', { deviceInfo }, req);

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
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
        
        if (token) {
            const tokenHash = hashToken(token);
            
            // Deactivate session
            await pool.execute(
                'UPDATE user_sessions SET is_active = FALSE WHERE token_hash = ?',
                [tokenHash]
            );
            
            await logUserAction(req.user.userId, 'user_logout', {}, req);
        }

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
            `SELECT u.user_id, u.username, u.email, u.first_name, u.last_name, 
                    u.phone, u.avatar_url, u.bio, u.is_verified, u.created_at,
                    p.theme, p.language, p.difficulty_level
             FROM users u
             LEFT JOIN user_preferences p ON u.user_id = p.user_id
             WHERE u.user_id = ? AND u.deleted_at IS NULL`,
            [req.user.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'משתמש לא נמצא' });
        }

        const user = users[0];
        
        // Get user progress stats
        const [progressStats] = await pool.execute(
            `SELECT 
                COUNT(*) as total_courses_started,
                SUM(CASE WHEN completed = TRUE THEN 1 ELSE 0 END) as completed_courses,
                AVG(progress_percentage) as average_progress,
                SUM(time_spent_minutes) as total_time_spent
             FROM user_progress 
             WHERE user_id = ?`,
            [req.user.userId]
        );

        // Get achievements count
        const [achievementStats] = await pool.execute(
            'SELECT COUNT(*) as total_achievements, SUM(points_earned) as total_points FROM user_achievements WHERE user_id = ?',
            [req.user.userId]
        );

        res.status(200).json({
            user: {
                id: user.user_id,
                username: user.username,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                phone: user.phone,
                avatarUrl: user.avatar_url,
                bio: user.bio,
                isVerified: user.is_verified,
                createdAt: user.created_at,
                preferences: {
                    theme: user.theme,
                    language: user.language,
                    difficultyLevel: user.difficulty_level
                }
            },
            stats: {
                coursesStarted: progressStats[0].total_courses_started || 0,
                coursesCompleted: progressStats[0].completed_courses || 0,
                averageProgress: Math.round(progressStats[0].average_progress || 0),
                totalTimeSpent: progressStats[0].total_time_spent || 0,
                totalAchievements: achievementStats[0].total_achievements || 0,
                totalPoints: achievementStats[0].total_points || 0
            }
        });

    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ error: 'שגיאה בטעינת הפרופיל' });
    }
});

// Update user profile
app.put('/api/profile', authenticateToken, [
    body('firstName').optional().trim().isLength({ min: 1, max: 100 }),
    body('lastName').optional().trim().isLength({ min: 1, max: 100 }),
    body('phone').optional().matches(/^05\d-?\d{7}$/),
    body('bio').optional().isLength({ max: 500 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: errors.array()[0].msg });
        }

        const { firstName, lastName, phone, bio } = req.body;

        await pool.execute(
            `UPDATE users SET 
                first_name = COALESCE(?, first_name),
                last_name = COALESCE(?, last_name),
                phone = COALESCE(?, phone),
                bio = COALESCE(?, bio),
                updated_at = CURRENT_TIMESTAMP
             WHERE user_id = ?`,
            [firstName, lastName, phone, bio, req.user.userId]
        );

        await logUserAction(req.user.userId, 'profile_updated', { firstName, lastName, phone }, req);

        res.status(200).json({ message: 'הפרופיל עודכן בהצלחה' });

    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({ error: 'שגיאה בעדכון הפרופיל' });
    }
});

// Get user progress
app.get('/api/progress', authenticateToken, async (req, res) => {
    try {
        const [progress] = await pool.execute(
            `SELECT course_name, module_name, lesson_name, completed, 
                    progress_percentage, time_spent_minutes, last_accessed,
                    bookmarked, rating, notes
             FROM user_progress 
             WHERE user_id = ? 
             ORDER BY course_name, last_accessed DESC`,
            [req.user.userId]
        );

        res.status(200).json({ progress });

    } catch (error) {
        console.error('Progress fetch error:', error);
        res.status(500).json({ error: 'שגיאה בטעינת ההתקדמות' });
    }
});

// Update progress
app.post('/api/progress', authenticateToken, [
    body('courseName').notEmpty(),
    body('moduleName').notEmpty(),
    body('progressPercentage').isFloat({ min: 0, max: 100 }),
    body('timeSpentMinutes').optional().isInt({ min: 0 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: errors.array()[0].msg });
        }

        const { courseName, moduleName, lessonName, progressPercentage, timeSpentMinutes, completed } = req.body;

        await pool.execute(
            `INSERT INTO user_progress 
             (user_id, course_name, module_name, lesson_name, progress_percentage, time_spent_minutes, completed)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
             progress_percentage = GREATEST(progress_percentage, VALUES(progress_percentage)),
             time_spent_minutes = time_spent_minutes + VALUES(time_spent_minutes),
             completed = VALUES(completed),
             last_accessed = CURRENT_TIMESTAMP`,
            [req.user.userId, courseName, moduleName, lessonName || null, progressPercentage, timeSpentMinutes || 0, completed || false]
        );

        // Check for achievements
        if (completed) {
            await checkAndAwardAchievements(req.user.userId, courseName);
        }

        res.status(200).json({ message: 'ההתקדמות נשמרה בהצלחה' });

    } catch (error) {
        console.error('Progress update error:', error);
        res.status(500).json({ error: 'שגיאה בשמירת ההתקדמות' });
    }
});

// Check and award achievements
async function checkAndAwardAchievements(userId, courseName) {
    try {
        // Check for course completion achievement
        const [courseProgress] = await pool.execute(
            'SELECT COUNT(*) as total, SUM(completed) as completed FROM user_progress WHERE user_id = ? AND course_name = ?',
            [userId, courseName]
        );

        if (courseProgress[0].completed === courseProgress[0].total && courseProgress[0].total > 0) {
            // Award course completion achievement
            await pool.execute(
                `INSERT IGNORE INTO user_achievements 
                 (user_id, achievement_type, achievement_name, achievement_description, course_name, points_earned)
                 VALUES (?, 'course_completion', ?, ?, ?, ?)`,
                [userId, `השלמת קורס ${courseName}`, `השלמת בהצלחה את קורס ${courseName}`, courseName, 100]
            );
        }

        // Check for dedication achievement (daily login streak)
        // Add more achievement logic here...

    } catch (error) {
        console.error('Achievement check error:', error);
    }
}

// Serve course content (protected route)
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
            
            // Log course access
            await logUserAction(req.user.userId, 'course_accessed', { course }, req);
            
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

// Get user sessions (for security dashboard)
app.get('/api/sessions', authenticateToken, async (req, res) => {
    try {
        const [sessions] = await pool.execute(
            `SELECT session_id, device_info, ip_address, location, 
                    is_active, last_activity, created_at
             FROM user_sessions 
             WHERE user_id = ? 
             ORDER BY last_activity DESC
             LIMIT 10`,
            [req.user.userId]
        );

        res.status(200).json({ sessions });

    } catch (error) {
        console.error('Sessions fetch error:', error);
        res.status(500).json({ error: 'שגיאה בטעינת הסשנים' });
    }
});

// Revoke session
app.delete('/api/sessions/:sessionId', authenticateToken, async (req, res) => {
    try {
        const { sessionId } = req.params;

        await pool.execute(
            'UPDATE user_sessions SET is_active = FALSE WHERE session_id = ? AND user_id = ?',
            [sessionId, req.user.userId]
        );

        await logUserAction(req.user.userId, 'session_revoked', { sessionId }, req);

        res.status(200).json({ message: 'הסשן בוטל בהצלחה' });

    } catch (error) {
        console.error('Session revoke error:', error);
        res.status(500).json({ error: 'שגיאה בביטול הסשן' });
    }
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch-all handler for client-side routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ 
        error: 'שגיאת שרת פנימית',
        ...(process.env.NODE_ENV === 'development' && { details: error.message })
    });
});

// Handle 404 errors
app.use((req, res) => {
    res.status(404).json({ error: 'הנתיב לא נמצא' });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down gracefully');
    await pool.end();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('SIGINT received, shutting down gracefully');
    await pool.end();
    process.exit(0);
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`🚀 Enhanced DevLearn Hub server running on port ${PORT}`);
    console.log(`📚 Access the learning platform at http://localhost:${PORT}`);
    console.log(`🗄️  Database management at http://localhost:8080 (phpMyAdmin)`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
    
    // Test database connection after server starts
    setTimeout(testDbConnection, 2000);
});

// Handle server errors
server.on('error', (error) => {
    console.error('Server error:', error);
});

module.exports = app;
