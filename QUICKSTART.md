# ⚡ Quick Start Guide – Cloud Quest Workshop

Get the Cloud Quest website up and running in minutes!

---

## 🚀 5-Minute Local Setup

### Step 1: Navigate to Project
```bash
cd c:\Users\teja2\Desktop\speech-to-sign\cloud-quest-workshop
```

### Step 2: Start Local Server
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server
```

### Step 3: Open in Browser
```
http://localhost:8000
```

✅ **Done!** Website is running locally.

---

## 📤 Deploying to Azure (10 Minutes)

### Prerequisites
- GitHub account (free)
- Azure account (free tier available)
- Git installed

### Step 1: Create GitHub Repository
```bash
# In your project folder
git init
git add .
git commit -m "Initial commit"

# Create repo on GitHub: https://github.com/new
# Copy repo URL

git remote add origin https://github.com/YOUR_USERNAME/cloud-quest-workshop.git
git branch -M main
git push -u origin main
```

### Step 2: Create Azure App Service
1. Go to https://portal.azure.com
2. Click "+ Create a resource"
3. Search "App Service"
4. Click "Create"
5. Fill form:
   - Name: `cloud-quest-workshop`
   - OS: Windows
   - Plan: Free F1
6. Click "Create"

### Step 3: Connect GitHub to Azure
1. In App Service → "Deployment Center"
2. Select "GitHub" as source
3. Authorize GitHub
4. Select your repository and branch (main)
5. Click "Save"

### Step 4: Deploy
1. Push changes to GitHub: `git push origin main`
2. GitHub Actions automatically deploys
3. Check status: GitHub → Actions tab

✅ **Live!** Your site is at `https://cloud-quest-workshop.azurewebsites.net`

---

## 📁 File Structure

```
cloud-quest-workshop/
├── index.html              # Website content
├── styles.css              # Styling
├── script.js               # Interactivity
├── .github/workflows/
│   └── azure-deploy.yml    # Auto-deploy config
├── web.config              # Azure settings
├── README.md               # Full guide
├── DEPLOYMENT.md           # Detailed Azure guide
└── ARCHITECTURE.md         # Technical diagrams
```

---

## 🎨 Customization

### Change Event Title
In `index.html`, find:
```html
<h1 class="hero-title">Cloud Quest</h1>
```
Replace with your title.

### Change Colors
In `styles.css`, edit:
```css
:root {
    --azure-primary: #0078d4;      /* Change this */
    --azure-secondary: #50e6ff;    /* Change this */
}
```

### Add Speaker Photo
In `index.html`, replace:
```html
<div class="speaker-avatar">SN</div>
```
With:
```html
<img src="speaker.jpg" alt="Speaker Name" class="speaker-avatar">
```

---

## ✅ Features Included

- ✅ Professional hero section
- ✅ Speaker profile
- ✅ Workshop agenda (3 sessions)
- ✅ Event details
- ✅ Registration form
- ✅ Mobile responsive
- ✅ Azure color theme
- ✅ Smooth animations
- ✅ Form validation
- ✅ GitHub Actions CI/CD
- ✅ Azure deployment ready

---

## 🆘 Troubleshooting

### Local site won't load
```bash
# Try different port
python -m http.server 8001

# Or check Python is installed
python --version
```

### CSS not showing
- Press Ctrl+Shift+Delete to clear cache
- Hard refresh with Ctrl+F5
- Check file paths in HTML

### Azure deployment fails
- Check GitHub Secrets: `Settings → Secrets → AZURE_CREDENTIALS`
- View logs: `GitHub → Actions → Workflow run → Logs`
- Restart app service: `Azure Portal → App Service → Restart`

### Form not working
- Open DevTools (F12)
- Check Console for errors
- Verify JavaScript is enabled

---

## 📞 Need Help?

| Issue | Solution |
|-------|----------|
| **Local testing** | See README.md → Local Development |
| **Azure setup** | See DEPLOYMENT.md → Step by step guide |
| **Code questions** | Check inline comments in files |
| **Architecture** | See ARCHITECTURE.md → Diagrams |

---

## 🎯 Next Steps

1. ✅ Run locally
2. ✅ Customize content
3. ✅ Deploy to Azure
4. ✅ Share with attendees
5. ✅ Monitor performance
6. ✅ Collect feedback

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| **Files** | 10+ |
| **Total Size** | ~100 KB |
| **Load Time** | < 2 seconds |
| **Browser Support** | Modern browsers |
| **Mobile Ready** | ✅ Yes |
| **Accessibility** | ✅ Good |
| **Security** | ✅ HTTPS + Headers |

---

## 🔗 Quick Links

- [Full README](README.md) – Complete project guide
- [Deployment Guide](DEPLOYMENT.md) – Step-by-step Azure instructions
- [Architecture](ARCHITECTURE.md) – Technical diagrams
- [GitHub Repo](https://github.com) – Source code
- [Azure Portal](https://portal.azure.com) – Deployment management

---

**Live Demo**: https://cloud-quest-workshop.azurewebsites.net  
**Last Updated**: March 14, 2026  
**Status**: ✅ Production Ready

Happy coding! 🚀
