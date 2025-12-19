# UMSIC Invisible Guardian - Deployment Guide

## 🚀 Quick Deployment Overview

UMSIC Invisible Guardian is a frontend-heavy application with backend service dependencies. This guide covers both local development and production deployment scenarios.

## 📋 Prerequisites

### System Requirements
- **Operating System**: Windows 10+, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Node.js**: Version 14.0 or higher (for development tools)
- **Python**: Version 3.7+ (alternative local server)
- **Git**: For version control
- **Modern Web Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+

### Network Requirements
- **Internet Connection**: Required for AI services and real-time features
- **HTTPS**: Recommended for production deployment
- **Firewall**: Ports 8000 (dev), 80/443 (prod) must be open

## 🛠️ Local Development Deployment

### Method 1: Using Python (Recommended)

1. **Navigate to project directory**:
   ```bash
   cd /path/to/UMSIC-INVISIBLEGUARDIAN
   ```

2. **Start Python HTTP server**:
   ```bash
   python -m http.server 8000
   ```
   *For Python 2.x: `python -m SimpleHTTPServer 8000`*

3. **Access the application**:
   - Main Gateway: `http://localhost:8000/index.html`
   - Worker Interface: `http://localhost:8000/worker.html`
   - Supervisor Interface: `http://localhost:8000/supervisor.html`
   - Manager Interface: `http://localhost:8000/manager.html`
   - Demo: `http://localhost:8000/demo.html`

### Method 2: Using Node.js

1. **Install serve globally** (if not already installed):
   ```bash
   npm install -g serve
   ```

2. **Start the server**:
   ```bash
   serve . -p 8000
   ```

3. **Access the application** at the same URLs as above.

### Method 3: Using PHP

1. **Start PHP built-in server**:
   ```bash
   php -S localhost:8000
   ```

2. **Access the application** at the same URLs.

## 🌐 Production Deployment

### Option 1: Static Web Hosting (GitHub Pages, Netlify, Vercel)

#### GitHub Pages Deployment

1. **Create a new repository** on GitHub
2. **Push your code** to the repository
3. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / master
   - Folder: / (root)
4. **Access your site** at `https://username.github.io/repository-name`

#### Netlify Deployment

1. **Sign up** at [netlify.com](https://netlify.com)
2. **Drag and drop** your project folder to Netlify
3. **Your site will be live** instantly with a random URL
4. **Custom domain** can be configured in site settings

#### Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy from project directory**:
   ```bash
   vercel
   ```

3. **Follow the prompts** to configure your project

### Option 2: Traditional Web Server (Apache/Nginx)

#### Apache Configuration

1. **Install Apache**:
   ```bash
   # Ubuntu/Debian
   sudo apt-get install apache2
   
   # CentOS/RHEL
   sudo yum install httpd
   ```

2. **Copy files to web root**:
   ```bash
   sudo cp -r /path/to/UMSIC-INVISIBLEGUARDIAN/* /var/www/html/
   ```

3. **Configure Apache** (create `/etc/apache2/sites-available/umsic.conf`):
   ```apache
   <VirtualHost *:80>
       ServerName your-domain.com
       DocumentRoot /var/www/html
       
       <Directory /var/www/html>
           AllowOverride All
           Require all granted
       </Directory>
       
       # Enable compression
       LoadModule deflate_module modules/mod_deflate.so
       <Location />
           SetOutputFilter DEFLATE
       </Location>
       
       # Cache static files
       <LocationMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
           ExpiresActive On
           ExpiresDefault "access plus 1 year"
       </LocationMatch>
   </VirtualHost>
   ```

4. **Enable site and restart Apache**:
   ```bash
   sudo a2ensite umsic.conf
   sudo systemctl reload apache2
   ```

#### Nginx Configuration

1. **Install Nginx**:
   ```bash
   # Ubuntu/Debian
   sudo apt-get install nginx
   
   # CentOS/RHEL
   sudo yum install nginx
   ```

2. **Copy files to web root**:
   ```bash
   sudo cp -r /path/to/UMSIC-INVISIBLEGUARDIAN/* /var/www/html/
   ```

3. **Configure Nginx** (create `/etc/nginx/sites-available/umsic`):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/html;
       index index.html;
       
       # Enable gzip compression
       gzip on;
       gzip_types text/css application/javascript image/svg+xml;
       
       # Cache static files
       location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
       
       # Handle SPA routing
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. **Enable site and restart Nginx**:
   ```bash
   sudo ln -s /etc/nginx/sites-available/umsic /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### Option 3: Docker Deployment

1. **Create Dockerfile**:
   ```dockerfile
   FROM nginx:alpine
   
   # Copy custom nginx config
   COPY nginx.conf /etc/nginx/nginx.conf
   
   # Copy application files
   COPY . /usr/share/nginx/html
   
   # Expose port
   EXPOSE 80
   
   # Start nginx
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create nginx.conf**:
   ```nginx
   events {
       worker_connections 1024;
   }
   
   http {
       include       /etc/nginx/mime.types;
       default_type  application/octet-stream;
       
       sendfile        on;
       keepalive_timeout  65;
       
       gzip on;
       gzip_types text/css application/javascript image/svg+xml;
       
       server {
           listen       80;
           server_name  localhost;
           root         /usr/share/nginx/html;
           index        index.html;
           
           location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
               expires 1y;
               add_header Cache-Control "public, immutable";
           }
           
           location / {
               try_files $uri $uri/ /index.html;
           }
       }
   }
   ```

3. **Build and run Docker container**:
   ```bash
   docker build -t umsic-guardian .
   docker run -d -p 80:80 --name umsic-container umsic-guardian
   ```

## 🔧 Backend Services Configuration

The frontend application requires the following backend services for full functionality:

### 1. AI Vision Service (Z.AI GLM-4.6V)
- **Purpose**: OCR and object detection for safety monitoring
- **Configuration**: Update API endpoints in `js/gateway.js`, `js/supervisor.js`
- **Example**:
  ```javascript
  const AI_API_ENDPOINT = 'https://api.z.ai/v1/vision';
  const AI_API_KEY = 'your-api-key-here';
  ```

### 2. Real-time Messaging (Firebase)
- **Purpose**: Real-time alerts and notifications
- **Configuration**: Update Firebase config in `js/main.js`
- **Example**:
  ```javascript
  const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project.firebaseio.com",
    projectId: "your-project-id",
    messagingSenderId: "your-sender-id"
  };
  ```

### 3. Database Service (PostgreSQL/MongoDB)
- **Purpose**: Store worker data, incidents, permits, analytics
- **API Endpoints**: Configure in respective JavaScript files
- **Required Endpoints**:
  - `POST /api/auth/login`
  - `POST /api/worker/checkin`
  - `GET /api/supervisor/workers`
  - `POST /api/supervisor/permit/validate`
  - `GET /api/manager/analytics/roi`
  - `POST /api/manager/ncr/authorize`

### 4. File Upload Service
- **Purpose**: Handle profile pictures, document uploads
- **Configuration**: Update upload endpoints in relevant JS files

## 🔒 Security Considerations

### HTTPS Configuration
1. **Obtain SSL certificate** (Let's Encrypt recommended):
   ```bash
   sudo certbot --nginx -d your-domain.com
   ```

2. **Force HTTPS redirect** (add to server config):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       return 301 https://$server_name$request_uri;
   }
   ```

### Security Headers
Add to your web server configuration:
```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
```

### Environment Variables
Store sensitive configuration in environment variables:
```bash
export AI_API_KEY="your-ai-api-key"
export FIREBASE_CONFIG="your-firebase-config"
export DB_CONNECTION_STRING="your-database-connection-string"
```

## 📊 Performance Optimization

### Caching Strategy
1. **Browser Caching**: Set appropriate cache headers for static assets
2. **CDN**: Use Cloudflare or similar for global content delivery
3. **Service Worker**: Implement offline functionality (optional)

### Asset Optimization
1. **Minify CSS/JS**: Use build tools like Webpack or Parcel
2. **Image Optimization**: Compress images and use WebP format
3. **Lazy Loading**: Implement lazy loading for images and components

### Monitoring
1. **Uptime Monitoring**: Use UptimeRobot or similar
2. **Performance Monitoring**: Google PageSpeed Insights, GTmetrix
3. **Error Tracking**: Sentry or similar service

## 🚨 Troubleshooting

### Common Issues

#### 1. Local Server Not Starting
- **Problem**: Port 8000 already in use
- **Solution**: Use different port or kill existing process:
  ```bash
  # Find process using port 8000
  lsof -i :8000  # macOS/Linux
  netstat -ano | findstr :8000  # Windows
  
  # Kill process
  kill -9 PID  # macOS/Linux
  taskkill /PID PID /F  # Windows
  ```

#### 2. CORS Errors
- **Problem**: API requests blocked due to CORS policy
- **Solution**: Configure backend to allow your domain or use proxy server

#### 3. Assets Not Loading
- **Problem**: CSS/JS files returning 404
- **Solution**: Check file paths and ensure server is serving from correct directory

#### 4. Real-time Features Not Working
- **Problem**: Firebase or WebSocket connections failing
- **Solution**: Check API keys, network connectivity, and firewall settings

### Debug Mode
Enable debug mode by adding to browser console:
```javascript
localStorage.setItem('debug', 'true');
```

This will enable additional logging in the application.

## 📞 Support

For deployment issues:
1. Check this guide first
2. Review browser console for errors
3. Verify network requests in browser dev tools
4. Contact YTL AI Labs support at support@ytl.ai

---

**Note**: This deployment guide covers the frontend application. Full production deployment requires implementing the backend services mentioned in the Backend Services Configuration section.