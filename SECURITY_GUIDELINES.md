# Crime Record Management System - Security Guidelines

## Table of Contents

1. [Authentication Security](#authentication-security)
2. [Authorization & Access Control](#authorization--access-control)
3. [Data Protection](#data-protection)
4. [API Security](#api-security)
5. [Infrastructure Security](#infrastructure-security)
6. [Deployment Security](#deployment-security)
7. [Incident Response](#incident-response)
8. [Compliance](#compliance)

---

## Authentication Security

### JWT Implementation

**Best Practices:**
- Use HS256 algorithm with minimum 256-bit secret
- Rotate JWT secrets every 90 days
- Set reasonable expiration times (24 hours for access tokens, 7 days for refresh tokens)
- Store refresh tokens in secure HTTP-only cookies

**Implementation:**
```javascript
// Generate strong JWT secret
const crypto = require('crypto');
const secret = crypto.randomBytes(32).toString('hex');
```

### Password Policy

**Requirements:**
- Minimum 8 characters
- Mix of uppercase, lowercase, numbers, special characters
- Cannot contain username or commonly used patterns
- No password reuse for last 5 passwords

**Implementation:**
```javascript
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
```

### Session Management

```javascript
// Secure session configuration
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true, // HTTPS only
    httpOnly: true, // No JavaScript access
    sameSite: 'strict', // CSRF protection
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
```

### Multi-Factor Authentication (MFA) - Recommended

```javascript
// TOTP (Time-based One-Time Password) implementation
const speakeasy = require('speakeasy');

// Generate secret
const secret = speakeasy.generateSecret({
  name: 'CRMS Police',
  issuer: 'Police Department'
});

// Verify code
const verified = speakeasy.totp.verify({
  secret: secret.base32,
  encoding: 'base32',
  token: userCode
});
```

---

## Authorization & Access Control

### Role-Based Access Control (RBAC)

**Roles:**
1. **Admin** - Full system access
2. **Officer** - FIR, investigation, evidence access
3. **Public User** - Complaint submission, status tracking

**Implementation:**
```javascript
// Middleware to check roles
const authorize = (allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    next();
  };
};

// Usage
router.post('/firs', authenticate, authorize(['admin', 'officer']), createFIR);
```

### Attribute-Based Access Control (ABAC) - Optional

```javascript
// Extended access control for specific records
const canAccessFIR = async (userId, firId) => {
  const fir = await FIR.findById(firId);
  
  // Public users can only see their own FIRs
  if (user.role === 'public') {
    return fir.filed_by.toString() === userId;
  }
  
  // Officers can see assigned FIRs
  if (user.role === 'officer') {
    return fir.assigned_to?.toString() === userId || 
           fir.investigation_team?.includes(userId);
  }
  
  // Admins can see all
  return user.role === 'admin';
};
```

---

## Data Protection

### Data Encryption

**At Rest:**
```javascript
// MongoDB field-level encryption
const encryptedSchema = new mongoose.Schema({
  email: {
    type: String,
    encrypt: true // Using mongoose-encryption
  },
  phone: {
    type: String,
    encrypt: true
  }
});
```

**In Transit:**
- Mandatory HTTPS/TLS 1.2+
- Secure WebSocket connections (WSS)

**Implementation:**
```javascript
// Force HTTPS
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  }
  next();
});

// HSTS Header
app.use(helmet.hsts({
  maxAge: 31536000, // 1 year
  includeSubDomains: true,
  preload: true
}));
```

### Data Anonymization

```javascript
// Anonymize complaint data
const anonymizeComplaint = (complaint) => {
  if (complaint.complainant.is_anonymous) {
    return {
      ...complaint,
      complainant: {
        name: 'Anonymous',
        email: null,
        phone: null,
        contact: null
      }
    };
  }
  return complaint;
};
```

### Data Retention Policy

```javascript
// Auto-delete old records
const deleteOldRecords = async () => {
  // Delete complaints older than 2 years
  const twoYearsAgo = new Date(Date.now() - 730 * 24 * 60 * 60 * 1000);
  
  await Complaint.deleteMany({
    createdAt: { $lt: twoYearsAgo },
    status: 'closed'
  });
};

// Run weekly
schedule.scheduleJob('0 0 * * 0', deleteOldRecords);
```

---

## API Security

### Input Validation

```javascript
// Comprehensive input validation
const validateFIR = (req, res, next) => {
  const { error, value } = Joi.object({
    station: Joi.string().required().min(3).max(100),
    complainant_name: Joi.string().required().trim(),
    crime_description: Joi.string().required().max(5000),
    crime_type: Joi.string().valid('theft', 'robbery', 'assault').required(),
    witnesses: Joi.array().items(Joi.object({
      name: Joi.string().required(),
      contact: Joi.string().pattern(/^[0-9]{10}$/).required()
    }))
  }).validate(req.body);

  if (error) return res.status(400).json({ error: error.details[0].message });
  req.validatedData = value;
  next();
};
```

### SQL/NoSQL Injection Prevention

```javascript
// Use parameterized queries (Mongoose handles this)
const searchFIR = async (query) => {
  // Good - Mongoose sanitizes automatically
  return FIR.findOne({ fir_number: query });
};

// Additional sanitization
import mongoSanitize from 'express-mongo-sanitize';
app.use(mongoSanitize());

// Additional validation
const sanitize = (data) => {
  if (typeof data === 'string') {
    return data.replace(/\$[a-zA-Z]+/g, ''); // Remove $ operators
  }
  return data;
};
```

### CSRF Protection

```javascript
// CSRF middleware
import csurf from 'csurf';

const csrfProtection = csurf({ cookie: true });

app.post('/api/firs', csrfProtection, (req, res) => {
  // Process request
});

// Return CSRF token in response
app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ token: req.csrfToken() });
});
```

### Rate Limiting

```javascript
// Aggressive rate limiting on sensitive endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many login attempts',
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100,
});

app.use('/api/auth/login', authLimiter);
app.use('/api/', apiLimiter);
```

### CORS Configuration

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

## Infrastructure Security

### Environment Variables

**Never Commit:**
```bash
# .gitignore
.env
.env.local
.env.*.local
secrets/
```

**Secure Management:**
```bash
# Use environment variable managers
npm install dotenv
npm install dotenv-vault
```

### Dependency Security

```bash
# Regular security audits
npm audit
npm audit fix

# Check for vulnerabilities
npm install -g snyk
snyk test

# Automated dependency updates
npm install -g dependabot
```

### Logging & Monitoring

```javascript
// Secure logging (don't log sensitive data)
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'crms' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Audit logging
const auditLog = (action, user, resource, result) => {
  logger.info({
    action,
    user: user._id,
    resource,
    result,
    timestamp: new Date()
  });
};
```

---

## Deployment Security

### Production Checklist

- [ ] All secrets in environment variables
- [ ] HTTPS/SSL enabled
- [ ] Firewall rules configured
- [ ] Rate limiting enabled
- [ ] Database backups automated
- [ ] Monitoring & alerting set up
- [ ] Logs centralized
- [ ] CORS properly configured
- [ ] Dependencies up-to-date
- [ ] Security headers enabled

### Nginx Configuration

```nginx
server {
  listen 443 ssl http2;
  server_name yourdomain.com;

  # SSL certificates
  ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

  # Security headers
  add_header Strict-Transport-Security "max-age=31536000" always;
  add_header X-Frame-Options "SAMEORIGIN" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-XSS-Protection "1; mode=block" always;

  # Reverse proxy
  location /api {
    proxy_pass http://localhost:5000;
    proxy_set_header Authorization $http_authorization;
    proxy_set_header Host $host;
  }
}
```

### Docker Security

```dockerfile
# Use official Node image
FROM node:18-alpine

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

WORKDIR /app

# Copy files with correct permissions
COPY package*.json ./
RUN npm ci --only=production

COPY --chown=nodejs:nodejs . .

USER nodejs

EXPOSE 5000
CMD ["node", "server.js"]
```

---

## Incident Response

### Security Incident Protocol

1. **Identify**: Detect suspicious activity
2. **Isolate**: Disconnect affected systems
3. **Contain**: Limit exposure
4. **Eradicate**: Remove threat
5. **Recover**: Restore systems
6. **Review**: Post-incident analysis

### Monitoring for Breaches

```javascript
// Monitor failed login attempts
const monitorFailedLogins = async (email, ip) => {
  const recentAttempts = await LoginAttempt.find({
    email,
    success: false,
    timestamp: { $gte: Date.now() - 3600000 }
  });

  if (recentAttempts.length > 5) {
    // Alert admin
    await Alert.create({
      type: 'suspicious_login_activity',
      email,
      ip,
      attempts: recentAttempts.length
    });
  }
};
```

---

## Compliance

### Data Protection Laws

- **GDPR**: Right to access, deletion, portability
- **India's DPDP Act**: Data protection compliance
- **Police Act**: Jurisdiction-specific regulations

### GDPR Compliance

```javascript
// Right to be forgotten
app.delete('/api/users/:userId/data', authenticate, async (req, res) => {
  // Only for public users who filed complaints
  const user = await User.findById(req.params.userId);
  
  if (user.role !== 'public') {
    return res.status(403).json({ error: 'Not permitted' });
  }

  // Delete personal data
  await Complaint.deleteMany({ 'complainant._id': user._id });
  await User.findByIdAndDelete(user._id);

  res.json({ success: true });
});
```

### Audit Trail

```javascript
// Maintain audit log of all sensitive operations
const AuditSchema = new mongoose.Schema({
  user_id: mongoose.Schema.Types.ObjectId,
  action: String,
  resource: String,
  resource_id: String,
  changes: mongoose.Schema.Types.Mixed,
  ip_address: String,
  timestamp: { type: Date, default: Date.now }
});

const auditLog = async (req, action, resource, changes) => {
  await Audit.create({
    user_id: req.user._id,
    action,
    resource,
    changes,
    ip_address: req.ip,
    timestamp: new Date()
  });
};
```

---

## Security Checklist

### Daily
- [ ] Review security logs
- [ ] Monitor failed login attempts
- [ ] Check system health

### Weekly
- [ ] Security audit
- [ ] Backup verification
- [ ] Dependency updates

### Monthly
- [ ] Penetration testing
- [ ] Access review
- [ ] Incident report review

### Quarterly
- [ ] Security assessment
- [ ] Compliance review
- [ ] Policy updates

---

## Emergency Contacts

- **Security Incident**: security@yourdomain.com
- **System Admin**: admin@yourdomain.com
- **IT Manager**: itmanager@yourdomain.com

---

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security](https://nodejs.org/en/docs/guides/security/)
- [MongoDB Security](https://docs.mongodb.com/manual/security/)
- [Express Security](https://expressjs.com/en/advanced/best-practice-security.html)

---

**Last Updated**: January 2024
**Version**: 1.0.0
