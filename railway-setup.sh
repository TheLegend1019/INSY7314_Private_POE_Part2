#!/bin/bash
# Railway Environment Variables Setup Script
# Run this script to set up environment variables for Railway deployment

echo "🚂 Railway Environment Variables Setup"
echo "======================================"

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Login to Railway (if not already logged in)
echo "🔐 Logging into Railway..."
railway login

# Set environment variables
echo "⚙️  Setting environment variables..."

# Generate a secure JWT secret
JWT_SECRET=$(openssl rand -base64 48 | tr -d "=+/" | cut -c1-32)
echo "Generated JWT_SECRET: $JWT_SECRET"

# Set variables
railway variables set JWT_SECRET="$JWT_SECRET"
railway variables set NODE_ENV="production"
railway variables set BCRYPT_ROUNDS="12"
railway variables set RATE_LIMIT_WINDOW_MS="900000"
railway variables set RATE_LIMIT_MAX_REQUESTS="100"
railway variables set HSTS_MAX_AGE="31536000"
railway variables set CSP_DIRECTIVES="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self'"

echo "✅ Environment variables set successfully!"
echo ""
echo "⚠️  IMPORTANT: After deployment, update CORS_ORIGIN with your Railway app URL:"
echo "   railway variables set CORS_ORIGIN=\"https://your-app-name.railway.app\""
echo ""
echo "🚀 Ready to deploy! Run: railway up"