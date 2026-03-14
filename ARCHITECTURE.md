# GitHub Repository Structure & CI/CD Architecture

Complete guide to the Cloud Quest Workshop GitHub repository and Azure deployment architecture.

---

## 📁 GitHub Repository Structure

```
cloud-quest-workshop/
│
├── .github/
│   └── workflows/
│       └── azure-deploy.yml              # GitHub Actions CI/CD pipeline for Azure deployment
│
├── index.html                            # Main HTML file (semantic structure, all sections)
├── styles.css                            # Professional CSS (Azure theme, responsive, animations)
├── script.js                             # JavaScript (interactivity, form handling, animations)
│
├── .gitignore                            # Git ignore configuration (node_modules, build, etc.)
├── .runtime                              # Node.js runtime specification for Azure
├── web.config                            # IIS configuration for Azure App Service
├── Procfile                              # Process configuration for Azure
│
├── README.md                             # Project overview and local setup guide
├── DEPLOYMENT.md                         # Step-by-step Azure deployment instructions
├── ARCHITECTURE.md                       # This file - Architecture and repository structure
│
└── LICENSE                               # License information (optional)

```

### File Descriptions

#### **Core Website Files**

| File | Purpose | Size | Key Features |
|------|---------|------|--------------|
| `index.html` | Main HTML file | ~15 KB | Semantic HTML5, all sections, form handling |
| `styles.css` | Styling with Azure theme | ~25 KB | CSS variables, responsive grid, animations |
| `script.js` | Interactive functionality | ~12 KB | Form validation, smooth scroll, analytics |

#### **Configuration Files**

| File | Purpose |
|------|---------|
| `.github/workflows/azure-deploy.yml` | GitHub Actions pipeline for automatic Azure deployment |
| `.gitignore` | Specifies files Git should ignore |
| `.runtime` | Defines Node.js runtime version |
| `web.config` | IIS configuration with security headers, compression |
| `Procfile` | Process execution configuration |

#### **Documentation Files**

| File | Purpose |
|------|---------|
| `README.md` | Project overview, features, local setup, customization |
| `DEPLOYMENT.md` | Complete Azure deployment guide with CLI commands |
| `ARCHITECTURE.md` | Repository structure and system architecture diagrams |

---

## 🔄 CI/CD Pipeline Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     DEVELOPMENT WORKFLOW                         │
└─────────────────────────────────────────────────────────────────┘

Developer's Local Machine
├── Edit files (index.html, styles.css, script.js)
├── Test locally: python -m http.server 8000
├── Commit changes: git commit -m "message"
└── Push to GitHub: git push origin main
                    │
                    ↓
┌─────────────────────────────────────────────────────────────────┐
│                    GITHUB REPOSITORY                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Branch: main                                            │   │
│  │  Files: index.html, styles.css, script.js, etc.         │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                    │
                    │ Webhook triggered on push
                    ↓
┌─────────────────────────────────────────────────────────────────┐
│               GITHUB ACTIONS (CI/CD Pipeline)                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Workflow: azure-deploy.yml                               │   │
│  │                                                           │   │
│  │ Job 1: BUILD                                             │   │
│  │ ├─ Checkout source code                                  │   │
│  │ ├─ Setup Node.js                                         │   │
│  │ ├─ Validate HTML files                                   │   │
│  │ ├─ Create deployment package (ZIP)                       │   │
│  │ └─ Upload artifact                                       │   │
│  │                                                           │   │
│  │ Job 2: DEPLOY                                            │   │
│  │ ├─ Download artifact                                     │   │
│  │ ├─ Login to Azure (using AZURE_CREDENTIALS secret)       │   │
│  │ ├─ Deploy to Azure Web App                               │   │
│  │ ├─ Verify deployment                                     │   │
│  │ └─ Logout from Azure                                     │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                    │
                    │ Deployment package
                    ↓
┌─────────────────────────────────────────────────────────────────┐
│                  MICROSOFT AZURE                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ App Service: cloud-quest-workshop                        │   │
│  │ Resource Group: rg-cloud-quest-workshop                  │   │
│  │ Plan: Standard / Free F1                                 │   │
│  │                                                           │   │
│  │ /site/wwwroot/                                           │   │
│  │ ├─ index.html                                            │   │
│  │ ├─ styles.css                                            │   │
│  │ ├─ script.js                                             │   │
│  │ └─ [other files]                                         │   │
│  │                                                           │   │
│  │ URL: https://cloud-quest-workshop.azurewebsites.net      │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                    │
                    ↓
            📱 Users Access Website

```

---

## 🏗️ System Architecture Diagram

```
┌────────────────────────────────────────────────────────────────┐
│                     CLOUD QUEST SYSTEM ARCHITECTURE              │
└────────────────────────────────────────────────────────────────┘

                          INTERNET
                            │
                            ↓
                    ┌───────────────┐
                    │   Browser /   │
                    │   Mobile App  │
                    └───────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ↓                   ↓                   ↓
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │ Chrome  │         │ Firefox │         │  Safari │
   └─────────┘         └─────────┘         └─────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                                       │
        ↓                                       ↓
  ┌──────────────────┐              ┌──────────────────┐
  │  HTTPS/TLS 1.2+  │              │  CDN (Optional)  │
  │  Auto Redirect   │              │  Edge Caching    │
  └──────────────────┘              └──────────────────┘
        │                                       │
        └───────────────────┬───────────────────┘
                            │
                            ↓
        ┌───────────────────────────────────────┐
        │   AZURE APP SERVICE (Front-end)       │
        │  ┌─────────────────────────────────┐  │
        │  │ cloud-quest-workshop            │  │
        │  │ (.azurewebsites.net)            │  │
        │  └─────────────────────────────────┘  │
        │                                       │
        │  ┌─────────────────────────────────┐  │
        │  │ Static Content                  │  │
        │  │ ├─ index.html                   │  │
        │  │ ├─ styles.css                   │  │
        │  │ ├─ script.js                    │  │
        │  │ └─ web.config (IIS)             │  │
        │  └─────────────────────────────────┘  │
        │                                       │
        │  ┌─────────────────────────────────┐  │
        │  │ HTTP Features                   │  │
        │  │ ├─ Gzip Compression             │  │
        │  │ ├─ Browser Caching              │  │
        │  │ ├─ Security Headers             │  │
        │  │ └─ CORS (if needed)             │  │
        │  └─────────────────────────────────┘  │
        │                                       │
        │  ┌─────────────────────────────────┐  │
        │  │ Monitoring & Logs               │  │
        │  │ ├─ Application Insights         │  │
        │  │ ├─ Log Stream                   │  │
        │  │ └─ Metrics                      │  │
        │  └─────────────────────────────────┘  │
        └───────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ↓                   ↓                   ↓
  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
  │  Database    │  │ Email Service│  │ Analytics    │
  │  (Future)    │  │  (Future)    │  │  (Optional)  │
  └──────────────┘  └──────────────┘  └──────────────┘

```

---

## 📊 Data Flow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    REQUEST/RESPONSE CYCLE                     │
└──────────────────────────────────────────────────────────────┘

USER REQUEST
│
├─ Browser Request
│  Method: GET / POST
│  URL: https://cloud-quest-workshop.azurewebsites.net
│  Headers: Accept, User-Agent, etc.
│
↓
AZURE APP SERVICE
│
├─ IIS Process Request
├─ Check web.config rules
├─ Route to index.html / file
├─ Apply compression (gzip)
├─ Add security headers
├─ Set cache control headers
│
↓
RESPONSE
│
├─ HTML Document (from cache or disk)
├─ Status: 200 OK
├─ Headers:
│  ├─ Content-Encoding: gzip
│  ├─ Cache-Control: max-age=2592000
│  ├─ X-Content-Type-Options: nosniff
│  ├─ X-Frame-Options: SAMEORIGIN
│  └─ Content-Security-Policy: [...]
│
↓
BROWSER
│
├─ Receive Response
├─ Parse HTML
├─ Load CSS (styles.css)
├─ Execute JavaScript (script.js)
├─ Render Page
│
↓
JAVASCRIPT EXECUTION
│
├─ Initialize smooth scroll
├─ Bind form handlers
├─ Setup intersection observers
├─ Log analytics events
├─ Apply animations on scroll
│
↓
USER SEES WEBSITE
│
└─ Interactive, responsive site

```

---

## 🔐 Security Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                  SECURITY LAYER DIAGRAM                         │
└────────────────────────────────────────────────────────────────┘

HTTPS/TLS LAYER
├─ Protocol: HTTPS (TLS 1.2+)
├─ Certificate: Azure-managed SSL
├─ Auto-redirect: HTTP → HTTPS
└─ Encryption: End-to-end

WEB.CONFIG SECURITY
├─ Request Filtering
│  ├─ Max URL: 4096 bytes
│  ├─ Max query: 2048 bytes
│  └─ Block: .config, .exe, .dll
│
├─ Security Headers
│  ├─ X-Content-Type-Options: nosniff
│  ├─ X-XSS-Protection: 1; mode=block
│  ├─ X-Frame-Options: SAMEORIGIN
│  ├─ Content-Security-Policy
│  └─ Referrer-Policy: strict-origin
│
└─ Request Limits
   ├─ Max content length: 30 MB
   └─ Timeout: 4 minutes

APPLICATION SECURITY
├─ Input Validation
│  └─ Client-side form validation
│
├─ Output Encoding
│  └─ HTML/JavaScript properly encoded
│
└─ No Sensitive Data
   └─ No hardcoded credentials

NETWORK SECURITY
├─ Azure Network Security Group
├─ DDoS Protection (Standard - free)
└─ WAF (optional, paid)

```

---

## 🔄 GitHub Actions Workflow Details

### Workflow File Location
```
.github/workflows/azure-deploy.yml
```

### Workflow Triggers
```yaml
on:
  push:
    branches: [ main ]          # Deploy on main branch push
  pull_request:
    branches: [ main ]          # Build on PR to main
```

### Jobs & Steps

**Job 1: BUILD**
```
1. Checkout code from GitHub
   └─ Uses: actions/checkout@v3

2. Setup Node.js
   └─ Uses: actions/setup-node@v3
   └─ Version: 18 LTS

3. Validate HTML
   └─ Run: Validate HTML files exist

4. Create package
   └─ Run: zip -r cloud-quest-release.zip

5. Upload artifact
   └─ Uses: actions/upload-artifact@v3
```

**Job 2: DEPLOY**
```
1. Checkout code
   └─ Uses: actions/checkout@v3

2. Azure Login
   └─ Uses: azure/login@v1
   └─ Creds: ${{ secrets.AZURE_CREDENTIALS }}

3. Deploy to Web App
   └─ Uses: azure/webapps-deploy@v2
   └─ Target: App Service name

4. Verify deployment
   └─ Run: Echo success message

5. Azure Logout
   └─ Run: az logout
```

---

## 📈 Performance Architecture

```
┌────────────────────────────────────────────────────────────────┐
│               PERFORMANCE OPTIMIZATION LAYERS                   │
└────────────────────────────────────────────────────────────────┘

CLIENT-SIDE OPTIMIZATION
├─ CSS Minification
├─ JavaScript Bundling
├─ Image Optimization
├─ Lazy Loading
└─ Browser Caching

NETWORK LAYER
├─ Gzip Compression (web.config)
├─ HTTP/2 Push
├─ CDN (optional)
└─ Browser Cache Headers

SERVER-SIDE
├─ Static Content Caching
├─ Response Compression
├─ Min-max Age headers
└─ Fast file serving

AZURE APP SERVICE
├─ Auto-scaling (if upgraded)
├─ Load balancing
├─ Distributed servers
└─ Global presence

TARGET METRICS
├─ Page Load: < 2 seconds
├─ First Paint: < 1 second
├─ Time to Interactive: < 3 seconds
└─ Lighthouse Score: 90+

```

---

## 🚀 Deployment Pipeline Status

```
┌─────────────────────────────────────────────────────────────┐
│                  DEPLOYMENT STATUS FLOW                      │
└─────────────────────────────────────────────────────────────┘

LOCAL DEVELOPMENT
│
├─ ✅ Create / Edit Files
├─ ✅ Test Locally
├─ ✅ Validate Code
└─ ✅ Commit & Push
        │
        ↓
GITHUB REPOSITORY
│
├─ ✅ Code Stored
├─ ✅ Webhook Triggers
├─ ✅ Status Checks (optional)
└─ ✅ PR Reviews (optional)
        │
        ↓
GITHUB ACTIONS
│
├─ ✅ Build Job Starts
├─ ✅ Dependencies Installed
├─ ✅ Tests Run (optional)
├─ ✅ Build Succeeds
├─ ✅ Artifact Created
└─ ✅ Deploy Job Starts
        │
        ↓
AZURE AUTHENTICATION
│
├─ ✅ Login with Credentials
├─ ✅ Verify Subscription
└─ ✅ Access Resource Group
        │
        ↓
AZURE DEPLOYMENT
│
├─ ✅ Retrieve Package
├─ ✅ Stop App Service (optional)
├─ ✅ Deploy Files
├─ ✅ Start App Service
└─ ✅ Warm Up Application
        │
        ↓
PRODUCTION
│
├─ ✅ App Running
├─ ✅ Health Check Passed
├─ ✅ Traffic Routed
└─ ✅ Monitoring Active

```

---

## 📊 Azure Resource Hierarchy

```
┌────────────────────────────────────────────────────────────────┐
│            AZURE SUBSCRIPTION & RESOURCES                       │
└────────────────────────────────────────────────────────────────┘

Azure Subscription (Free Trial)
│
├─ Resource Group: rg-cloud-quest-workshop
│  │
│  ├─ App Service Plan: asp-cloud-quest-workshop
│  │  │
│  │  └─ App Service: cloud-quest-workshop
│  │     ├─ Runtime: IIS / Node.js
│  │     ├─ OS: Windows / Linux
│  │     ├─ SKU: Free F1 (1 GB, 60 min/day)
│  │     ├─ URL: cloud-quest-workshop.azurewebsites.net
│  │     ├─ Deployment Slots (not in Free)
│  │     ├─ Certificates (free Azure-managed)
│  │     ├─ Backups (not in Free)
│  │     ├─ Traffic Manager (optional)
│  │     ├─ Scale Out (not in Free)
│  │     └─ Monitoring
│  │        ├─ Application Insights (optional)
│  │        ├─ App Service Logs
│  │        ├─ Metrics
│  │        └─ Alerts
│  │
│  └─ (Future: Database, Storage Account, etc.)
│
└─ (Other Resource Groups)

```

---

## 🔗 Integration Points

```
┌────────────────────────────────────────────────────────────────┐
│           EXTERNAL INTEGRATIONS (OPTIONAL)                      │
└────────────────────────────────────────────────────────────────┘

FUTURE ADDITIONS:

1. EMAIL SERVICE
   ├─ SendGrid / Azure Mail
   ├─ Form submission emails
   └─ Event notifications

2. DATABASE
   ├─ Azure SQL Database / Cosmos DB
   ├─ Store registrations
   └─ Query attendee data

3. ANALYTICS
   ├─ Google Analytics
   ├─ Azure Application Insights
   └─ Heatmaps / Session recording

4. PAYMENT (if needed)
   ├─ Stripe / PayPal
   └─ Process ticket payments

5. API INTEGRATIONS
   ├─ QR Code Generator API
   ├─ Email delivery services
   └─ CRM integration

6. MONITORING & ALERTS
   ├─ Azure Monitor
   ├─ Application Insights
   ├─ Slack notifications
   └─ SMS alerts

```

---

## 📝 Branching Strategy

```
main (Production)
│
├─ Always deployment-ready
├─ Protected branch (require PR reviews)
├─ CI/CD triggers on push
├─ Production-level code only
│
└─ develop (Development)
   │
   ├─ Staging branch
   ├─ Feature branches merge here
   └─ Tests must pass
      │
      └─ feature/* (Feature Branches)
         ├─ feature/form-validation
         ├─ feature/dark-mode
         ├─ feature/analytics
         └─ feature/mobile-optimization

GIT WORKFLOW:
1. Create feature branch: git checkout -b feature/feature-name
2. Make changes and commit
3. Push to GitHub: git push origin feature/feature-name
4. Create Pull Request
5. Code review & merge to develop
6. Merge develop to main (when ready for prod)
7. GitHub Actions auto-deploys to Azure

```

---

## ✅ Repository Checklist

- [x] Project files organized properly
- [x] GitHub Actions workflow configured
- [x] Azure credentials in secrets
- [x] README.md with setup instructions
- [x] DEPLOYMENT.md with detailed guide
- [x] web.config with IIS configuration
- [x] .gitignore with proper rules
- [x] Source code commented
- [x] No sensitive data in code
- [x] Mobile responsive design
- [x] Form validation implemented
- [x] Animations and interactivity added
- [x] Azure color scheme applied

---

## 🎓 Learning Path

1. **Understand GitHub Actions**
   - Read: https://docs.github.com/actions

2. **Learn Azure App Service**
   - Read: https://docs.microsoft.com/azure/app-service/

3. **CI/CD Best Practices**
   - Read: https://docs.microsoft.com/devops/

4. **Web Development**
   - HTML5: https://html.spec.whatwg.org/
   - CSS: https://developer.mozilla.org/css/
   - JS: https://developer.mozilla.org/javascript/

---

## 📞 Support

- **GitHub Issues**: Report bugs and feature requests
- **Azure Support**: https://portal.azure.com/#help
- **Community**: Stack Overflow, GitHub Discussions

---

**Last Updated**: March 14, 2026  
**Repository**: cloud-quest-workshop  
**Status**: ✅ Production Ready
