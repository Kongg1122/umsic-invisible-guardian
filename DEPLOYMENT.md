# UMSIC Invisible Guardian - Deployment Guide

## 🚀 Quick Deployment

### Prerequisites
- Modern web browser with JavaScript ES6+ support
- Git account (for GitHub Pages) or web hosting service

### Method 1: GitHub Pages (Recommended - Free)

1. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Repository name: `umsic-invisible-guardian`
   - Make it **Public**
   - Click "Create repository"

2. **Push Your Code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/umsic-invisible-guardian.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository → **Settings** → **Pages**
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
   - Click **Save**

4. **Your site will be live at**:
   ```
   https://YOUR_USERNAME.github.io/umsic-invisible-guardian
   ```

### Method 2: Netlify Drop (Instant)

1. Go to **https://app.netlify.com/drop**
2. **Drag this entire folder** into your browser
3. **Get instant public URL** (no setup required!)

## 📱 Access Points

Once deployed, your system provides:

- **🏠 Main Gateway**: `your-url/index.html` - Role selection & registration
- **👷 Worker Hub**: `your-url/worker.html` - Safety monitoring & alerts
- **📋 Supervisor Portal**: `your-url/supervisor.html` - CCTV & permit management
- **📊 Manager Dashboard**: `your-url/manager.html` - Analytics & ROI tracking

## 🔧 Backend Services (For Full Functionality)

The frontend requires these backend services:

1. **AI Vision Service** (Z.AI GLM-4.6V) - OCR and object detection
2. **Real-time Messaging** (Firebase) - Alerts and notifications
3. **Database** (PostgreSQL/MongoDB) - Data storage
4. **API Gateway** - RESTful services

## 📄 Project Structure

```
umsic-invisible-guardian/
├── index.html          # Main gateway/entry portal
├── worker.html         # Worker interface
├── supervisor.html     # Supervisor interface
├── manager.html        # Manager interface
├── styles/             # CSS files
│   ├── main.css
│   ├── gateway.css
│   ├── worker.css
│   ├── supervisor.css
│   └── manager.css
├── js/                 # JavaScript files
│   ├── main.js
│   ├── gateway.js
│   ├── worker.js
│   ├── supervisor.js
│   └── manager.js
├── assets/             # Images and icons
└── README.md           # Project documentation
```

## 🌐 Features

- **Multi-language Support**: English, Bahasa Melayu, Mandarin, Bengali, Tamil
- **Role-based Access**: Worker, Supervisor, Manager interfaces
- **Real-time Safety Monitoring**: AI-powered threat detection
- **Financial Analytics**: ROI tracking and LAD avoidance
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🔒 Security

- Data sovereignty: Malaysia (YTL AI Cloud)
- AES-256 encryption
- ISO 27001 certified
- PDPA compliant

---

**Built with ❤️ in Malaysia, for Malaysia's construction industry safety.**