export interface Template {
  name: string;
  description: string;
  icon: string;
  content: string;
}

export const templates: Template[] = [
  {
    name: "Next.js",
    description: "Next.js application with common integrations",
    icon: "▲",
    content: `# Next.js Environment Variables
# See: https://nextjs.org/docs/app/building-your-application/configuring/environment-variables

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=My App

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# API Keys
NEXT_PUBLIC_API_KEY=
API_SECRET_KEY=

# Email (Resend / SendGrid)
EMAIL_FROM=noreply@example.com
RESEND_API_KEY=

# Storage (S3 / Uploadthing)
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=

# Analytics
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_POSTHOG_KEY=`,
  },
  {
    name: "Express",
    description: "Express.js / Node.js API server",
    icon: "🟢",
    content: `# Express / Node.js API
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d
BCRYPT_ROUNDS=12

# CORS
CORS_ORIGIN=http://localhost:3000

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=

# File Uploads
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# Logging
LOG_LEVEL=debug

# Rate Limiting
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100`,
  },
  {
    name: "Django",
    description: "Django Python web framework",
    icon: "🐍",
    content: `# Django Environment Variables
DEBUG=True
SECRET_KEY=your-secret-key-here
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DATABASE_URL=postgres://user:password@localhost:5432/mydb
# Or individual settings:
DB_ENGINE=django.db.backends.postgresql
DB_NAME=mydb
DB_USER=user
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432

# Redis / Cache
REDIS_URL=redis://localhost:6379/0
CACHE_BACKEND=django.core.cache.backends.redis.RedisCache

# Email
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
EMAIL_USE_TLS=True

# Static / Media
STATIC_URL=/static/
MEDIA_URL=/media/
AWS_STORAGE_BUCKET_NAME=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=

# Security
CSRF_TRUSTED_ORIGINS=http://localhost:3000
SECURE_SSL_REDIRECT=False`,
  },
  {
    name: "Rails",
    description: "Ruby on Rails application",
    icon: "💎",
    content: `# Rails Environment Variables
RAILS_ENV=development
SECRET_KEY_BASE=your-secret-key-base
RAILS_MASTER_KEY=

# Database
DATABASE_URL=postgres://user:password@localhost:5432/mydb_development

# Redis
REDIS_URL=redis://localhost:6379/0

# Action Mailer
SMTP_ADDRESS=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=
SMTP_PASSWORD=
MAILER_SENDER=noreply@example.com

# Active Storage
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_BUCKET=
AWS_REGION=us-east-1

# Action Cable
CABLE_URL=redis://localhost:6379/1

# Sidekiq
SIDEKIQ_CONCURRENCY=5

# App Config
APP_HOST=localhost:3000
FORCE_SSL=false`,
  },
];
