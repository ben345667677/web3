# 🚀 DevLearn Hub - Complete Learning Platform

A comprehensive, containerized learning platform for mastering essential development tools: Docker, Git, Python, and Linux. Built with Node.js, MySQL, and Docker Compose with full user authentication and progress tracking.

## ✨ Features

- **📚 Comprehensive Learning Content**: Complete courses for Docker, Git, Python, and Linux
- **🔐 User Authentication**: Secure registration and login system with JWT tokens
- **📊 Progress Tracking**: Track your learning progress across all courses
- **🐳 Fully Containerized**: Easy deployment with Docker Compose
- **🛡️ Security Features**: Rate limiting, input validation, password hashing
- **📱 Responsive Design**: Works on desktop, tablet, and mobile devices
- **🗄️ Database Management**: Built-in phpMyAdmin for database administration

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web App       │    │   MySQL DB      │    │   phpMyAdmin    │
│   (Node.js)     │────│   (Database)    │────│   (DB Admin)    │
│   Port: 3000    │    │   Port: 3306    │    │   Port: 8080    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │  Docker Network │
                    │  devlearn-net   │
                    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git installed
- 8GB+ available disk space

### Installation

1. **Clone the repository:**
```bash
git clone <your-repository-url>
cd devlearn-hub
```

2. **Create environment file:**
```bash
# Copy example environment file
cp env.example .env

# Edit .env file with your preferred settings (optional)
# The default settings will work for local development
```

3. **Start the application:**
```bash
# Build and start all services
docker-compose up -d

# View logs (optional)
docker-compose logs -f
```

4. **Access the application:**
- **Main Application**: http://localhost:3000
- **Database Admin**: http://localhost:8080
  - Server: `db`
  - Username: `devlearn_user`
  - Password: `devlearn_password`

## 🎯 Usage

### Creating an Account

1. Navigate to http://localhost:3000
2. Click "Sign Up" in the top navigation
3. Fill in your details:
   - First Name
   - Last Name
   - Email address
   - Password (minimum 8 characters)
4. Click "Create Account"

### Logging In

1. Click "Login" in the top navigation
2. Enter your email and password
3. Click "Login"

### Learning Content

After logging in, you can access:
- **🐳 Docker Course**: Complete containerization guide
- **📱 Git Course**: Version control mastery
- **🐍 Python Course**: Programming from basics to advanced
- **🐧 Linux Course**: System administration and command line

### Progress Tracking

- Your learning progress is automatically tracked
- View progress in the sidebar
- Progress is saved to the database
- Resume where you left off

## 🛠️ Development

### Local Development Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start MySQL locally or use Docker:**
```bash
# Option 1: Use Docker for database only
docker-compose up -d db

# Option 2: Use full Docker setup
docker-compose up -d
```

3. **Start development server:**
```bash
# If using Docker database
npm run dev

# If using full Docker setup, the app is already running
```

### Project Structure

```
devlearn-hub/
├── docker-compose.yml      # Docker services configuration
├── Dockerfile             # Web app container definition
├── package.json           # Node.js dependencies and scripts
├── server.js              # Main application server
├── database/
│   └── init.sql           # Database initialization script
├── public/
│   └── index.html         # Frontend application
├── docker/
│   └── index.md           # Docker course content
├── git/
│   └── index.md           # Git course content
├── python/
│   └── index.md           # Python course content
├── linux/
│   └── index.md           # Linux course content
└── README.md              # This file
```

### Database Schema

The application uses MySQL with the following main tables:

- **users**: User accounts and authentication
- **user_sessions**: JWT token management
- **user_progress**: Learning progress tracking
- **user_preferences**: User settings and preferences

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

#### Progress Tracking
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Update progress

#### Content
- `GET /api/courses/:course` - Get course content

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database host | `db` |
| `DB_PORT` | Database port | `3306` |
| `DB_NAME` | Database name | `devlearn_db` |
| `DB_USER` | Database user | `devlearn_user` |
| `DB_PASSWORD` | Database password | `devlearn_password` |
| `JWT_SECRET` | JWT signing secret | `your-super-secret-jwt-key-change-in-production` |
| `NODE_ENV` | Environment | `development` |
| `PORT` | Application port | `3000` |

### Docker Compose Services

- **web**: Node.js application server
- **db**: MySQL 8.0 database
- **phpmyadmin**: Database administration interface

## 🛡️ Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Content Security Policy headers
- **Session Management**: Secure session handling

## 📊 Monitoring

### Health Check

The application provides a health check endpoint:
```bash
curl http://localhost:3000/health
```

### Logs

View application logs:
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs web
docker-compose logs db

# Follow logs
docker-compose logs -f
```

### Database Monitoring

Access phpMyAdmin at http://localhost:8080 to:
- View database tables
- Monitor user registrations
- Check progress data
- Run custom queries

## 🚀 Deployment

### Production Deployment

1. **Update environment variables:**
```bash
# Set production values in .env
NODE_ENV=production
JWT_SECRET=your-very-secure-production-secret
DB_PASSWORD=secure-production-password
```

2. **Use production Docker Compose:**
```bash
# Create production override
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

3. **Set up reverse proxy (recommended):**
```nginx
# Nginx configuration example
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🧪 Testing

### Manual Testing

1. **User Registration:**
   - Create account with valid email
   - Try duplicate email (should fail)
   - Test password requirements

2. **Authentication:**
   - Login with correct credentials
   - Try wrong password (should fail)
   - Test logout functionality

3. **Course Access:**
   - Access courses when logged in
   - Try accessing without login (should redirect)
   - Test progress tracking

### Database Testing

Connect to database and verify:
```sql
-- Check user creation
SELECT * FROM users;

-- Check progress tracking
SELECT * FROM user_progress;

-- Check session management
SELECT * FROM user_sessions;
```

## 🔍 Troubleshooting

### Common Issues

1. **Port Already in Use:**
```bash
# Check what's using the port
lsof -i :3000
# Kill the process or change port in docker-compose.yml
```

2. **Database Connection Issues:**
```bash
# Check database logs
docker-compose logs db

# Restart database
docker-compose restart db
```

3. **Container Build Issues:**
```bash
# Rebuild containers
docker-compose build --no-cache
docker-compose up -d
```

### Reset Everything

```bash
# Stop and remove all containers, volumes, and networks
docker-compose down -v --remove-orphans

# Remove images (optional)
docker-compose down --rmi all

# Start fresh
docker-compose up -d
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with descriptive messages
6. Push to your fork
7. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Course content inspired by industry best practices
- Built with modern web technologies
- Containerized for easy deployment
- Designed for learning and education

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Look at the application logs: `docker-compose logs`
3. Verify your environment configuration
4. Check database connectivity
5. Create an issue in the repository

---

**Happy Learning! 🚀**

Start your journey in mastering Docker, Git, Python, and Linux with DevLearn Hub!
