# Azure Deployment Guide – Cloud Quest Workshop

Complete step-by-step instructions for deploying the Cloud Quest website to Microsoft Azure App Service with CI/CD integration.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Azure Setup](#azure-setup)
3. [GitHub Configuration](#github-configuration)
4. [Deployment Methods](#deployment-methods)
5. [Post-Deployment](#post-deployment)
6. [Troubleshooting](#troubleshooting)
7. [Cost Monitoring](#cost-monitoring)

---

## 📦 Prerequisites

Before starting deployment, ensure you have:

### Required Accounts
- ✅ GitHub account (free at https://github.com)
- ✅ Microsoft Azure account (free tier available)
- ✅ Local Git installation

### Required Software
```bash
# Check if Git is installed
git --version

# Install Git if needed: https://git-scm.com/

# Install Azure CLI (optional but recommended)
# Windows: https://aka.ms/installazurecliwindows
# macOS: brew install azure-cli
# Linux: curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

### System Requirements
- Windows 10+, macOS 10.15+, or Linux
- 4GB RAM minimum
- Internet connection
- Text editor or IDE

---

## 🌐 Azure Setup

### Step 1: Create Azure Account

1. **Visit Azure Portal**
   - Go to https://portal.azure.com
   - Sign up for free account (includes $200 credit for 30 days)

2. **Verify Your Identity**
   - Accept terms and conditions
   - Add payment method (no charge during free tier)

### Step 2: Create Resource Group

1. **In Azure Portal, search for "Resource Groups"**
   ```
   Search bar → Type "Resource Groups" → Click
   ```

2. **Click "Create" or "+ Create"**

3. **Fill in the form:**
   ```
   Subscription: Free Trial (or your subscription)
   Resource Group Name: rg-cloud-quest-workshop
   Region: (Select closest to your users - e.g., East US, Europe West)
   ```

4. **Click "Review + Create"** → **Create**

### Step 3: Create App Service Plan

1. **Search for "App Service plans"**
   ```
   Search bar → Type "App Service plans" → Click
   ```

2. **Click "+ Create"**

3. **Fill in the form:**
   ```
   Subscription: Free Trial
   Resource Group: rg-cloud-quest-workshop
   Name: asp-cloud-quest-workshop
   Operating System: Windows (or Linux)
   Region: Same as Resource Group
   Pricing Plan: Free F1 (100 MB storage, 60 min/day compute)
   ```

4. **Click "Review + Create"** → **Create**

### Step 4: Create App Service

1. **Search for "App Services"**
   ```
   Search bar → Type "App Services" → Click
   ```

2. **Click "+ Create"** → **Web App**

3. **Fill in the Basic tab:**
   ```
   Subscription: Free Trial
   Resource Group: rg-cloud-quest-workshop
   Name: cloud-quest-workshop (must be globally unique)
   Runtime stack: .NET 6 (LTS) or Node 18 LTS
   Operating System: Windows
   Region: East US (or your region)
   App Service Plan: asp-cloud-quest-workshop (Free F1)
   ```

4. **Click "Review + Create"** → **Create**

5. **Wait for deployment to complete** (2-3 minutes)

6. **Note your App Service URL:**
   ```
   Format: https://cloud-quest-workshop.azurewebsites.net
   ```

---

## 🔄 GitHub Configuration

### Step 5: Create GitHub Repository

1. **Login to GitHub**
   - Go to https://github.com
   - Sign in with your account

2. **Create New Repository**
   - Click "+" → "New repository"
   - Fill in details:
     ```
     Repository name: cloud-quest-workshop
     Description: Professional event website for Azure workshop
     Public: Yes (for better integration)
     Initialize with README: No (we have one)
     ```

3. **Click "Create repository"**

4. **Copy the repository URL**
   - Example: `https://github.com/yourusername/cloud-quest-workshop.git`

### Step 6: Initialize Local Git Repository

```bash
# Navigate to project folder
cd c:\Users\teja2\Desktop\speech-to-sign\cloud-quest-workshop

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Cloud Quest Workshop website"

# Add remote repository
git remote add origin https://github.com/yourusername/cloud-quest-workshop.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 7: Create Deployment Credentials

1. **In Azure Portal, go to your App Service**
   - Search for "cloud-quest-workshop"
   - Click on the App Service

2. **Go to Deployment Center**
   ```
   Left sidebar → Deployment Center
   ```

3. **Select Source: GitHub**
   ```
   Source: GitHub
   Authorization: Click "Authorize" → Sign in with GitHub
   Organization: Your GitHub username
   Repository: cloud-quest-workshop
   Branch: main
   ```

4. **Click "Save"**

5. **Verify the workflow file was created**
   - Check GitHub repo: `.github/workflows/` folder
   - Should see `azure-deploy.yml` or similar

---

## 🚀 Deployment Methods

### Method 1: Automatic Deployment via GitHub Actions (Recommended)

**Benefits:**
- ✅ Automatic deployment on every push
- ✅ No manual steps required
- ✅ Best for CI/CD

**Steps:**

1. **Ensure workflow file exists**
   - Check `.github/workflows/azure-deploy.yml` in GitHub

2. **Create Azure Credentials Secret**
   ```
   In GitHub repo → Settings → Secrets and variables → Actions → New repository secret
   
   Name: AZURE_CREDENTIALS
   Value: [Azure credentials JSON - see Step 8 below]
   ```

3. **Generate Azure Credentials**
   ```bash
   # In Azure CLI or PowerShell
   az ad sp create-for-rbac --name "cloud-quest-workshop" --role contributor \
     --scopes /subscriptions/{subscription-id}/resourceGroups/rg-cloud-quest-workshop \
     --json-auth
   
   # Or use Azure Portal:
   # 1. Go to App Service → Deployment Center
   # 2. View workflow file
   # 3. Follow "Manage publish profile" instructions
   ```

4. **Push changes to GitHub**
   ```bash
   git add .
   git commit -m "Update deployment configuration"
   git push origin main
   ```

5. **Verify deployment**
   - Go to GitHub → Actions tab
   - Watch the workflow run
   - Check Azure App Service for live app

### Method 2: Manual Deployment via Azure CLI

```bash
# Install Azure CLI if not done yet
# https://aka.ms/installazurecliwindows

# Login to Azure
az login

# Deploy app
az webapp deployment source config-zip \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --src cloud-quest-release.zip

# Or deploy directly from GitHub
az webapp deployment source config \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --repo-url https://github.com/yourusername/cloud-quest-workshop.git \
  --branch main
```

### Method 3: Deployment via Azure Portal

1. **In App Service, go to Deployment Center**

2. **Select "External Git"**

3. **Enter Repository Details:**
   ```
   Repository: https://github.com/yourusername/cloud-quest-workshop.git
   Branch: main
   Repository Type: Git
   ```

4. **Click "Save"**

5. **Wait for initial deployment**

### Method 4: ZIP File Upload

1. **Prepare the package**
   ```bash
   cd c:\Users\teja2\Desktop\speech-to-sign\cloud-quest-workshop
   powershell -Command "Compress-Archive -Path '*' -DestinationPath app.zip"
   ```

2. **In Azure App Service:**
   ```
   Go to Deployment Center → Manual deployment
   Drag and drop app.zip
   ```

---

## ⚙️ Post-Deployment Configuration

### Step 8: Configure App Service Settings

1. **Go to Azure Portal → App Service → Configuration**

2. **Add Application Settings:**
   ```
   Key: WEBSITE_RUN_FROM_PACKAGE
   Value: 1
   ```

3. **Go to Startup Commands**
   ```
   IIS Handler mappings or startup command: (leave default)
   ```

### Step 9: Enable Application Logging (Optional)

1. **In App Service, go to "App Service logs"**

2. **Enable:**
   ```
   ✓ Application logging: On (File System)
   Level: Information
   ```

3. **Click "Save"**

### Step 10: Setup Custom Domain (Optional)

1. **In App Service → Custom domains**

2. **Add custom domain**
   - Example: `cloudquest.yourdomain.com`
   - Follow DNS verification steps

3. **Add TLS/SSL certificate**
   - Use free Azure-managed certificate

---

## 🔍 Verification

### Test Your Deployment

```bash
# 1. Visit your app in browser
https://cloud-quest-workshop.azurewebsites.net

# 2. Check status code
curl -I https://cloud-quest-workshop.azurewebsites.net
# Should return: HTTP/1.1 200 OK

# 3. View logs in Azure Portal
# App Service → Log stream
```

### Verify File Structure

In Azure Portal:
```
App Service → App Service Editor (or SCM site)
/site/wwwroot/ should contain:
├── index.html
├── styles.css
├── script.js
├── .github/workflows/
├── README.md
└── DEPLOYMENT.md
```

---

## 📊 Performance Monitoring

### View Diagnostics

```bash
# In Azure CLI:
az monitor metrics list \
  --resource-group rg-cloud-quest-workshop \
  --resource-type Microsoft.Web/sites \
  --resource cloud-quest-workshop
```

### Monitor in Portal

1. **Go to App Service → Metrics**

2. **View:**
   - CPU Time
   - Memory usage
   - Request count
   - Response time

---

## 🆘 Troubleshooting

### Issue: Deployment Fails

**Solution 1: Check Workflow File**
```bash
# Make sure .github/workflows/azure-deploy.yml exists
git ls-files | grep workflow
```

**Solution 2: Check GitHub Secrets**
```
GitHub → Settings → Secrets → Verify AZURE_CREDENTIALS exists
```

**Solution 3: View Logs**
```
GitHub → Actions → Click failed workflow → View logs
```

### Issue: 404 Page Not Found

**Solution:**
```
1. App Service → Configuration → Default documents
2. Add: index.html at the top
3. Save and restart app
```

### Issue: Blank Page / CSS Not Loading

**Solution:**
```
1. Check browser DevTools (F12)
2. Verify file paths in index.html
3. Clear cache (Ctrl+Shift+Delete)
4. Check App Service logs
```

### Issue: "Deployment Successful" but Site Shows Error

**Solution:**
```bash
# 1. Restart the app
az webapp restart --resource-group rg-cloud-quest-workshop --name cloud-quest-workshop

# 2. Stop and start
az webapp stop --resource-group rg-cloud-quest-workshop --name cloud-quest-workshop
az webapp start --resource-group rg-cloud-quest-workshop --name cloud-quest-workshop

# 3. Check web.config file exists
# (it should be auto-generated by Azure)
```

### Issue: GitHub Actions Timeout

**Solution:**
```yaml
# In .github/workflows/azure-deploy.yml, add timeout:
jobs:
  deploy:
    timeout-minutes: 30
    runs-on: ubuntu-latest
```

### Issue: High CPU/Memory Usage

**Solution:**
1. Upgrade App Service Plan (from Free to Standard)
2. Optimize JavaScript/CSS
3. Implement caching headers
4. Enable compression in Azure

---

## 💰 Cost Management

### Free Tier Limits (F1)

| Resource | Limit |
|----------|-------|
| CPU | 60 minutes/day |
| Memory | 165 MB |
| Storage | 1 GB |
| Bandwidth | Included |
| Custom domains | 0 |
| SSL | Not supported |

### Cost Optimization

1. **Keep using Free F1 tier** (perfect for static sites)
   - ✅ Sufficient for this HTML/CSS/JS site
   - ✅ No monthly charges

2. **If you need more:**
   ```
   Standard Plan: ~$10-50/month
   Premium Plan: ~$50-200+/month
   ```

3. **Monitor costs:**
   ```
   Azure Portal → Cost Management + Billing
   ```

### Setting up Alerts

```bash
# Azure CLI
az monitor metrics alert create \
  --resource-group rg-cloud-quest-workshop \
  --name "High-CPU-Alert" \
  --scopes "/subscriptions/{id}/resourceGroups/rg-cloud-quest-workshop/providers/Microsoft.Web/sites/cloud-quest-workshop" \
  --description "Alert when CPU exceeds 80%" \
  --condition "avg Percentage CPU > 80" \
  --window-size 5m \
  --evaluation-frequency 1m
```

---

## 📈 Scaling (When Needed)

### Vertical Scaling (Upgrade Plan)

```bash
# Change to Standard plan
az appservice plan update \
  --resource-group rg-cloud-quest-workshop \
  --name asp-cloud-quest-workshop \
  --sku S1
```

### Horizontal Scaling (Multiple Instances)

```bash
# Configure autoscaling
az monitor autoscale create \
  --resource-group rg-cloud-quest-workshop \
  --resource asp-cloud-quest-workshop \
  --resource-type "Microsoft.Web/serverfarms" \
  --min-count 1 \
  --max-count 3 \
  --count 1
```

---

## 🔐 Security Configuration

### Enable HTTPS (Default on Azure)

✅ **Already enabled** - Azure provides free SSL/TLS

### Configure CORS (if needed later)

```bash
# In Azure CLI
az webapp cors add \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --allowed-origins "*"
```

### Add Security Headers (in web.config)

See `web.config` file for security configuration.

---

## 🔄 Continuous Integration / Deployment Checklist

- [ ] GitHub repository created and code pushed
- [ ] Azure App Service created with Free F1 plan
- [ ] Deployment Center configured with GitHub source
- [ ] GitHub Actions workflow created (`azure-deploy.yml`)
- [ ] Azure credentials stored in GitHub Secrets
- [ ] First deployment completed successfully
- [ ] Website accessible at `https://cloud-quest-workshop.azurewebsites.net`
- [ ] Custom domain configured (optional)
- [ ] Monitoring and alerts set up (optional)
- [ ] Team members invited to repository

---

## 📞 Support Resources

### Azure Support
- **Documentation**: https://docs.microsoft.com/azure/
- **Support**: https://portal.azure.com/#help
- **Community**: https://stackoverflow.com/questions/tagged/azure

### GitHub Support
- **GitHub Docs**: https://docs.github.com
- **Community**: https://github.community

### Workshop Support
- **Email**: events@allianceuniversity.edu
- **Phone**: +91 (080) XXXX-XXXX

---

## 🎓 Learning Resources

### Azure Learning
- [Azure Fundamentals (AZ-900)](https://docs.microsoft.com/learn/paths/azure-fundamentals/)
- [Azure App Service Documentation](https://docs.microsoft.com/azure/app-service/)
- [GitHub Actions for Azure](https://docs.microsoft.com/azure/developer/github)

### Related Technologies
- [HTML5 Specification](https://html.spec.whatwg.org/)
- [CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

---

## ✅ Deployment Checklist

Before going live:

- [ ] All HTML files validated (no errors)
- [ ] CSS loads properly on all devices
- [ ] JavaScript functionality tested
- [ ] Forms validated (client-side working)
- [ ] Images optimized (if added)
- [ ] Mobile responsiveness tested
- [ ] Links checked (internal and external)
- [ ] Page load time acceptable (< 3 seconds)
- [ ] SEO metadata added (title, meta description)
- [ ] Google Analytics integrated (optional)
- [ ] 404 error page configured (optional)
- [ ] Database backups configured (if applicable)
- [ ] Team notified of live URL
- [ ] Monitoring alerts created

---

## 🎉 Success!

Your Cloud Quest Workshop website is now live on Azure!

**Next Steps:**
1. Share the URL with attendees
2. Monitor traffic and performance
3. Collect feedback for improvements
4. Keep Azure subscription active
5. Update content as needed

**Live URL:** `https://cloud-quest-workshop.azurewebsites.net`

---

**Last Updated**: March 14, 2026  
**Deployment Status**: ✅ Ready for Production

For questions, contact the Cloud Quest Team or Azure Community Support.
