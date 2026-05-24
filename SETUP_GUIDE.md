# Crime Record Management System - Complete Setup Guide

## Prerequisites

- Node.js v16+ and npm v8+
- MongoDB 5.0+ (local or MongoDB Atlas cloud)
- Redis (for caching and sessions)
- Git
- Postman or similar API testing tool (optional)

---

## Part 1: Backend Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/crms

# JWT
JWT_SECRET=your-random-secret-key-min-32-chars
JWT_EXPIRE=24h
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_REFRESH_EXPIRE=7d

# Email (Gmail example)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your-email@gmail.com
MAIL_PASSWORD=your-app-specific-password

# Firebase (optional)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-email@firebase.com

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Google Maps
GOOGLE_MAPS_API_KEY=your-api-key
```

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
# macOS
brew services start mongodb-community

# Windows
mongod

# Linux
sudo systemctl start mongod
```

**Option B: MongoDB Atlas Cloud**
- Create account at https://www.mongodb.com/cloud/atlas
- Create cluster
- Get connection string and add to .env

### Step 4: Seed Initial Data (Optional)

```bash
npm run seed
```

This creates sample admin user and test data.

**Default Admin Credentials:**
```
Email: admin@police.gov
Password: Admin@12345
```

### Step 5: Start Backend Server

```bash
# Development mode with hot reload
npm run dev

# Production mode
npm start
```

Backend will run on: http://localhost:5000

Test endpoint:
```bash
curl http://localhost:5000/health
```

---

## Part 2: Frontend Setup

### Step 1: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 2: Configure Environment

```bash
cat > .env.local << EOF
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
EOF
```

### Step 3: Start Frontend Development Server

```bash
npm run dev
```

Frontend will run on: http://localhost:3000

### Step 4: Build for Production

```bash
npm run build
```

Optimized build will be in `dist/` directory.

---

## Part 3: Database Setup

### MongoDB Collections

The system automatically creates these collections:

```javascript
// Users (admin, officer, public)
db.users

// FIRs (First Information Reports)
db.firs

// Criminal Records
db.criminals

// Public Complaints
db.complaints

// Investigations
db.investigations

// Evidence/Attachments
db.evidence

// Notifications
db.notifications
```

### Create Initial Admin Account

```bash
npm run seed
```

Or manually via API:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "admin@police.gov",
    "password": "SecurePassword123!",
    "role": "admin"
  }'
```

### Backup Database

```bash
npm run backup
```

### Restore Database

```bash
mongorestore --uri "mongodb://localhost:27017" dump/
```

---

## Part 4: Docker Deployment (Optional)

### Build Docker Images

```bash
# Backend
docker build -f docker/Dockerfile.backend -t crms-backend .

# Frontend
docker build -f docker/Dockerfile.frontend -t crms-frontend .
```

### Run with Docker Compose

```bash
docker-compose -f docker/docker-compose.yml up -d
```

### Stop Services

```bash
docker-compose -f docker/docker-compose.yml down
```

---

## Part 5: Production Deployment

### Server Requirements

- Ubuntu 20.04 LTS
- 2GB RAM minimum, 4GB recommended
- 20GB storage minimum
- Let's Encrypt SSL certificate

### Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Enable HTTPS/SSL certificates
- [ ] Set secure CORS origins
- [ ] Use strong JWT secrets
- [ ] Enable database encryption
- [ ] Set up automated backups
- [ ] Configure firewall rules
- [ ] Set up monitoring & logging
- [ ] Configure email service
- [ ] Enable rate limiting

### Deploy to AWS EC2

```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Clone repository
git clone your-repo-url
cd crms-project

# Install Node
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
curl https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Install PM2 for process management
sudo npm install -g pm2

# Set up environment
cp backend/.env.example backend/.env
# Edit .env with production settings

# Install dependencies
cd backend && npm install
cd ../frontend && npm install && npm run build

# Start services
pm2 start "npm start" --name "crms-backend"
pm2 save
pm2 startup
```

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create crms-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-uri
heroku config:set JWT_SECRET=your-secret

# Deploy
git push heroku main
```

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel
```

---

## Part 6: SSL/HTTPS Setup

### Using Let's Encrypt

```bash
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

sudo certbot certonly --standalone -d yourdomain.com

# Add to nginx config
listen 443 ssl;
ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
```

### Auto-renewal

```bash
sudo certbot renew --dry-run
```

---

## Testing APIs

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@police.gov",
    "password": "Admin@12345"
  }'
```

### Create FIR

```bash
curl -X POST http://localhost:5000/api/firs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "station": "Central Police Station",
    "complaint_date": "2024-01-15",
    "complainant_name": "John Smith",
    "complainant_contact": "9876543210",
    "crime_type": "theft",
    "crime_category": "ipc",
    "crime_description": "Theft of electronic items"
  }'
```

### Get All FIRs

```bash
curl -X GET "http://localhost:5000/api/firs?page=1&limit=20" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Monitoring & Logging

### View Logs

```bash
# Backend logs
pm2 logs crms-backend

# Docker logs
docker logs crms-backend
```

### Monitor Performance

```bash
pm2 monit
```

### Setup Monitoring Dashboard

```bash
pm2 install pm2-auto-pull
pm2 install pm2-logrotate
```

---

## Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Restart MongoDB
sudo systemctl restart mongod

# Check MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### JWT Token Errors

```bash
# Regenerate secrets in .env
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
```

### CORS Errors

Update `CLIENT_URL` in backend `.env` to match frontend URL.

---

## Security Best Practices

1. **Never commit `.env` file** - Add to `.gitignore`
2. **Use HTTPS in production** - Set secure cookies
3. **Keep dependencies updated** - `npm audit fix`
4. **Implement rate limiting** - Already configured
5. **Use strong passwords** - Min 8 chars, mix of letters/numbers
6. **Rotate JWT secrets regularly**
7. **Enable database encryption**
8. **Set up firewall rules** - Whitelist IP addresses
9. **Use VPN for admin access**
10. **Regular security audits** - Penetration testing

---

## Maintenance Tasks

### Weekly

```bash
# Backup database
npm run backup

# Check logs for errors
tail -f logs/app.log

# Monitor disk space
df -h
```

### Monthly

```bash
# Update dependencies
npm update

# Security audit
npm audit

# Database cleanup
mongo < scripts/cleanup-db.js
```

### Quarterly

- Review user access
- Rotate credentials
- Security assessment
- Performance optimization

---

## Support & Documentation

- API Documentation: `/docs/API_DOCUMENTATION.md`
- Database Schema: `/docs/DATABASE_SCHEMA.md`
- Security Guide: `/docs/SECURITY.md`
- Troubleshooting: `/docs/TROUBLESHOOTING.md`

---

## System Architecture

```
┌─────────────────────────────────────────────┐
│           React Frontend (Port 3000)         │
├─────────────────────────────────────────────┤
│  Authentication │ Dashboard │ FIR Manager   │
│  Criminal DB    │ Analytics │ Complaints    │
└──────────────────────┬──────────────────────┘
                       │ HTTP/REST/WebSocket
┌──────────────────────▼──────────────────────┐
│     Express.js Backend (Port 5000)          │
├──────────────────────────────────────────────┤
│  Auth Service  │ FIR Service   │ Case Mgmt  │
│  User Service  │ Evidence Mgmt │ Analytics  │
└──────────────────────┬──────────────────────┘
       ┌───────────────┼───────────────┐
       │               │               │
   ┌───▼──┐     ┌─────▼────┐   ┌──────▼─────┐
   │MongoDB│    │ Redis     │   │ Firebase   │
   │(Data) │    │(Cache)    │   │(Notify)    │
   └───────┘    └───────────┘   └────────────┘
```

Happy deploying! 🚀
