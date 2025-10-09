# Railway Deployment Guide

## 🚂 Deploy SecurePaymentsPortal to Railway

This guide will help you deploy your SecurePaymentsPortal to Railway with PostgreSQL database support.

## Prerequisites

1. **Railway Account**: Sign up at [railway.app](https://railway.app)
2. **Railway CLI** (optional): `npm install -g @railway/cli`
3. **Git Repository**: Your code should be in a Git repository

## Quick Deploy (Recommended)

### Method 1: Deploy from GitHub

1. **Connect Repository**:
   - Go to [railway.app](https://railway.app)
   - Click "Deploy from GitHub repo"
   - Select your `INSY7314_POE_Part2` repository
   - Choose this branch: `main`

2. **Add PostgreSQL Database**:
   - In your Railway project dashboard
   - Click "Add Service" → "Database" → "PostgreSQL"
   - Railway will automatically create and configure the database

3. **Configure Environment Variables**:
   Click on your app service → "Variables" → Add these variables:

   ```bash
   # Security (REQUIRED)
   JWT_SECRET=your-super-secure-jwt-secret-at-least-32-characters-long
   BCRYPT_ROUNDS=12
   
   # Application
   NODE_ENV=production
   PORT=3000
   
   # CORS (Replace with your Railway app URL)
   CORS_ORIGIN=https://your-app-name.railway.app
   
   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   
   # Security Headers
   HSTS_MAX_AGE=31536000
   CSP_DIRECTIVES=default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self'
   ```

   > **Note**: Railway automatically provides `DATABASE_URL` when you add PostgreSQL

4. **Deploy**:
   - Railway will automatically build and deploy
   - Wait for deployment to complete (usually 2-5 minutes)

### Method 2: Railway CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Add PostgreSQL
railway add postgresql

# Set environment variables
railway variables set JWT_SECRET="your-super-secure-jwt-secret-here"
railway variables set NODE_ENV="production"
railway variables set BCRYPT_ROUNDS="12"

# Deploy
railway up
```

## Configuration Details

### Environment Variables Explained

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ Auto-provided | `postgresql://user:pass@host:port/db` |
| `JWT_SECRET` | Secret for JWT tokens (32+ chars) | ✅ Required | `your-super-secure-secret-key-here-32chars` |
| `NODE_ENV` | Environment mode | ✅ Required | `production` |
| `PORT` | Server port | ✅ Auto-provided | `3000` |
| `CORS_ORIGIN` | Allowed CORS origin | ✅ Required | `https://your-app.railway.app` |
| `BCRYPT_ROUNDS` | Password hashing rounds | ⚠️ Recommended | `12` |

### Security Configuration

The application includes enterprise-grade security features:

- **TLS/HTTPS**: Automatically provided by Railway
- **HSTS**: HTTP Strict Transport Security headers  
- **CSP**: Content Security Policy headers
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Password Hashing**: bcrypt with 12+ rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: All inputs validated and sanitized

## Post-Deployment Steps

### 1. Get Your App URL
After deployment, Railway provides a URL like:
```
https://your-app-name.railway.app
```

### 2. Update CORS Origin
Update the `CORS_ORIGIN` environment variable with your actual Railway URL:
```bash
CORS_ORIGIN=https://your-actual-app-name.railway.app
```

### 3. Test the Application

**Login Credentials** (from your seed data):
- **Customer**: `customer1` / `StrongP@ssw0rd!`
- **Employee**: `employee1` / `StrongerP@ssw0rd!`

**Test Endpoints**:
- Health Check: `https://your-app.railway.app/health`
- Frontend: `https://your-app.railway.app`
- API: `https://your-app.railway.app/api`

### 4. Monitor Deployment

Check the Railway dashboard for:
- ✅ Build logs
- ✅ Application logs  
- ✅ Database connection
- ✅ SSL certificate

## Troubleshooting

### Common Issues

**Build Failures**:
```bash
# Check build logs in Railway dashboard
# Ensure all dependencies are in package.json
```

**Database Connection Issues**:
```bash
# Verify DATABASE_URL is set automatically by Railway
# Check PostgreSQL service is running
```

**CORS Errors**:
```bash
# Update CORS_ORIGIN with your actual Railway URL
# Ensure no trailing slash in CORS_ORIGIN
```

**JWT Errors**:
```bash
# Ensure JWT_SECRET is at least 32 characters
# Use a strong, random secret
```

### Logs and Debugging

```bash
# View logs via CLI
railway logs

# View logs in dashboard
# Go to your project → Service → Logs tab
```

## Advanced Configuration

### Custom Domain (Optional)

1. In Railway dashboard → Service → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `CORS_ORIGIN` environment variable

### Scaling (Pro Plan)

Railway automatically handles scaling, but you can configure:
- CPU limits
- Memory limits  
- Replica count (Pro plan)

## Security Considerations

### Production Checklist

- ✅ Strong JWT_SECRET (32+ characters)
- ✅ HTTPS enabled (automatic on Railway)
- ✅ Environment variables secured
- ✅ Database connection encrypted
- ✅ Rate limiting enabled
- ✅ CORS properly configured
- ✅ Security headers enabled
- ✅ Input validation active

### Monitoring

Railway provides built-in monitoring for:
- Response times
- Error rates
- Resource usage
- Uptime

## Support

- **Railway Docs**: [docs.railway.app](https://docs.railway.app)
- **Railway Discord**: [discord.gg/railway](https://discord.gg/railway)
- **Application Issues**: Check your Railway service logs

---

## Quick Commands Summary

```bash
# Deploy via CLI
railway login && railway init && railway add postgresql && railway up

# View logs
railway logs

# Set environment variable
railway variables set KEY="value"

# Open in browser
railway open
```

Your SecurePaymentsPortal will be live at: `https://your-app-name.railway.app` 🚀