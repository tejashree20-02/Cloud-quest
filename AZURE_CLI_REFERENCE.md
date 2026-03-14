# Azure CLI Commands Reference – Cloud Quest Workshop

Complete Azure CLI commands for managing the Cloud Quest Workshop deployment.

---

## 📋 Table of Contents

1. [Installation](#installation)
2. [Authentication](#authentication)
3. [Resource Management](#resource-management)
4. [App Service Operations](#app-service-operations)
5. [Deployment](#deployment)
6. [Monitoring](#monitoring)
7. [Cleanup](#cleanup)

---

## 🔧 Installation

### Windows (PowerShell)

```powershell
# Download and install Azure CLI for Windows
Invoke-WebRequest -Uri https://aka.ms/installazurecliwindows -OutFile AzureCLI.msi
Start-Process msiexec.exe -Wait -ArgumentList '/I AzureCLI.msi /quiet'

# Verify installation
az --version
```

### macOS

```bash
# Using Homebrew
brew install azure-cli

# Verify installation
az --version
```

### Linux

```bash
# Ubuntu/Debian
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# RHEL/CentOS
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
sudo dnf install azure-cli

# Verify
az --version
```

---

## 🔐 Authentication

### Login to Azure

```bash
# Interactive login (opens browser)
az login

# Login with service principal
az login --service-principal \
  -u <client-id> \
  -p <client-secret> \
  --tenant <tenant-id>

# Check logged-in account
az account show

# List all subscriptions
az account list

# Set default subscription
az account set --subscription <subscription-id>
```

### Logout

```bash
# Logout from Azure
az logout
```

---

## 📦 Resource Management

### Create Resource Group

```bash
# Create new resource group
az group create \
  --name rg-cloud-quest-workshop \
  --location eastus

# List all resource groups
az group list

# Get specific resource group
az group show --name rg-cloud-quest-workshop

# Delete resource group (removes all resources)
az group delete --name rg-cloud-quest-workshop --yes
```

### Manage Resources

```bash
# List all resources in resource group
az resource list --resource-group rg-cloud-quest-workshop

# Get resource details
az resource show \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --resource-type Microsoft.Web/sites

# Tag resource
az resource tag \
  --ids /subscriptions/{subscriptionId}/resourceGroups/rg-cloud-quest-workshop/providers/Microsoft.Web/sites/cloud-quest-workshop \
  --tags environment=production project=cloud-quest
```

---

## 🏗️ App Service Operations

### Create App Service Plan

```bash
# Create Windows App Service Plan (Free tier)
az appservice plan create \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --sku FREE \
  --is-linux false

# Create Linux App Service Plan
az appservice plan create \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --sku FREE \
  --is-linux true

# List all App Service Plans
az appservice plan list

# Get plan details
az appservice plan show \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Delete App Service Plan
az appservice plan delete \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop
```

### Create Web App

```bash
# Create Web App (Windows)
az webapp create \
  --resource-group rg-cloud-quest-workshop \
  --plan asp-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --runtime "DOTNET|6.0"

# Create Web App (Linux/Node.js)
az webapp create \
  --resource-group rg-cloud-quest-workshop \
  --plan asp-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --runtime "node|18-lts"

# List all Web Apps
az webapp list

# Get Web App details
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Delete Web App
az webapp delete \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop
```

### Manage Web App Settings

```bash
# List app settings
az webapp config appsettings list \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Set app setting
az webapp config appsettings set \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --settings WEBSITE_RUN_FROM_PACKAGE=1

# Remove app setting
az webapp config appsettings delete \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --setting-names SETTING_NAME
```

### Web App Start/Stop/Restart

```bash
# Start Web App
az webapp start \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Stop Web App
az webapp stop \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Restart Web App
az webapp restart \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop
```

### View App Properties

```bash
# Get app URL
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "defaultHostName" \
  --output tsv

# Get all URLs
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "hostNames" \
  --output table

# Get app state
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "state" \
  --output tsv
```

---

## 🚀 Deployment

### Deploy from Local ZIP

```bash
# Create ZIP package
Compress-Archive -Path '*' -DestinationPath app.zip  # PowerShell

# Deploy ZIP
az webapp deployment source config-zip \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --src app.zip

# Verify deployment
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "repositorySiteName"
```

### Deploy from GitHub

```bash
# Configure GitHub source
az webapp deployment source config \
  --resource-group rg-cloud-quest-workshop \
  --name cloud-quest-workshop \
  --repo-url https://github.com/YOUR_USERNAME/cloud-quest-workshop.git \
  --branch main \
  --git-token YOUR_GITHUB_TOKEN

# Verify source configuration
az webapp deployment source show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop
```

### Get Deployment Credentials

```bash
# Get FTP credentials
az webapp deployment list-publishing-credentials \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "{ftp: publishingProfile[?publishMethod=='FTP'].publishUrl | [0], user: publishingProfile[?publishMethod=='FTP'].userName | [0]}"

# Get publish profile (for deployment tools)
az webapp deployment list-publishing-profiles \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --xml
```

### View Deployment History

```bash
# List deployments
az webapp deployment list \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Get specific deployment
az webapp deployment show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --deployment-id <deployment-id>
```

---

## 📊 Monitoring & Diagnostics

### View Metrics

```bash
# Get CPU percentage
az monitor metrics list \
  --resource-group rg-cloud-quest-workshop \
  --resource-type Microsoft.Web/sites \
  --resource cloud-quest-workshop \
  --metric CpuPercentage

# Get memory usage
az monitor metrics list \
  --resource-group rg-cloud-quest-workshop \
  --resource-type Microsoft.Web/sites \
  --resource cloud-quest-workshop \
  --metric MemoryPercentage

# Get request count
az monitor metrics list \
  --resource-group rg-cloud-quest-workshop \
  --resource-type Microsoft.Web/sites \
  --resource cloud-quest-workshop \
  --metric RequestsCount

# Get response time
az monitor metrics list \
  --resource-group rg-cloud-quest-workshop \
  --resource-type Microsoft.Web/sites \
  --resource cloud-quest-workshop \
  --metric AverageResponseTime
```

### View Logs

```bash
# Stream application logs
az webapp log tail \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Download recent logs
az webapp log download \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --log-file logs.zip

# Configure logging
az webapp log config \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --application-logging true \
  --level verbose
```

### Setup Alerts

```bash
# Create alert for high CPU
az monitor metrics alert create \
  --name "High-CPU-Alert" \
  --resource-group rg-cloud-quest-workshop \
  --scopes /subscriptions/{subscriptionId}/resourceGroups/rg-cloud-quest-workshop/providers/Microsoft.Web/sites/cloud-quest-workshop \
  --description "Alert when CPU exceeds 80%" \
  --condition "avg Percentage CPU > 80" \
  --window-size 5m \
  --evaluation-frequency 1m \
  --severity 3

# List alerts
az monitor metrics alert list \
  --resource-group rg-cloud-quest-workshop
```

### Check Health

```bash
# Ping health endpoint
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "defaultHostName"

# Full health check
curl -I https://cloud-quest-workshop.azurewebsites.net
```

---

## 🔗 Custom Domains

### Add Custom Domain

```bash
# Verify domain ownership (add DNS record)
az webapp config hostname add \
  --webapp-name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --hostname yourdomain.com

# Verify DNS record
nslookup asuid.yourdomain.com
```

### Configure SSL/TLS

```bash
# Create free managed certificate
az webapp config ssl create \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --hostname yourdomain.com

# Bind certificate
az webapp config ssl bind \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --certificate-thumbprint <thumbprint> \
  --ssl-type SNI
```

---

## ⚙️ Scaling

### Scale Up (Vertical)

```bash
# Change plan to Standard
az appservice plan update \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --sku S1

# Available SKUs: FREE, SHARED, BASIC, STANDARD, PREMIUM, ISOLATED
```

### Scale Out (Horizontal)

```bash
# Create autoscale rule
az monitor autoscale create \
  --resource-group rg-cloud-quest-workshop \
  --resource asp-cloud-quest-workshop \
  --resource-type "Microsoft.Web/serverfarms" \
  --name "cpu-autoscale" \
  --min-count 1 \
  --max-count 3 \
  --count 1

# Add scale rule
az monitor autoscale rule create \
  --resource-group rg-cloud-quest-workshop \
  --autoscale-name "cpu-autoscale" \
  --condition "Percentage CPU > 70 avg 5m" \
  --scale out 1
```

---

## 🧹 Cleanup

### Delete Everything

```bash
# Delete entire resource group (all resources)
az group delete \
  --name rg-cloud-quest-workshop \
  --yes \
  --no-wait

# Verify deletion
az group exists --name rg-cloud-quest-workshop
```

### Selective Deletion

```bash
# Delete only Web App
az webapp delete \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Delete App Service Plan
az appservice plan delete \
  --name asp-cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Delete resource group only
az group delete \
  --name rg-cloud-quest-workshop
```

---

## 📝 Batch Operations

### Create Complete Environment

```bash
#!/bin/bash
# Save as setup.sh and run: bash setup.sh

RESOURCE_GROUP="rg-cloud-quest-workshop"
LOCATION="eastus"
APP_PLAN="asp-cloud-quest-workshop"
APP_NAME="cloud-quest-workshop"

# Create resource group
az group create \
  --name $RESOURCE_GROUP \
  --location $LOCATION

# Create App Service Plan
az appservice plan create \
  --name $APP_PLAN \
  --resource-group $RESOURCE_GROUP \
  --sku FREE

# Create Web App
az webapp create \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP \
  --plan $APP_PLAN

echo "✅ Environment created!"
echo "App URL: https://$APP_NAME.azurewebsites.net"
```

### Deploy Script

```bash
#!/bin/bash
# Save as deploy.sh and run: bash deploy.sh

RESOURCE_GROUP="rg-cloud-quest-workshop"
APP_NAME="cloud-quest-workshop"

# Create ZIP
zip -r app.zip . -x "*.git*" "*.github*"

# Deploy
az webapp deployment source config-zip \
  --resource-group $RESOURCE_GROUP \
  --name $APP_NAME \
  --src app.zip

# Restart
az webapp restart \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP

echo "✅ Deployment complete!"
```

---

## 🆘 Troubleshooting Commands

```bash
# Check if app is running
az webapp show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop \
  --query "state"

# Get error logs
az webapp log tail \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Restart app
az webapp restart \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop

# Check connectivity
curl -v https://cloud-quest-workshop.azurewebsites.net

# Get configuration
az webapp config show \
  --name cloud-quest-workshop \
  --resource-group rg-cloud-quest-workshop
```

---

## 📚 Additional Resources

- [Azure CLI Documentation](https://docs.microsoft.com/cli/azure/)
- [Azure Web Apps Reference](https://docs.microsoft.com/cli/azure/webapp)
- [Azure CLI Examples](https://github.com/Azure/azure-cli)
- [Azure CLI Cheat Sheet](https://docs.microsoft.com/azure/azure-cli-cheat-sheet)

---

**Last Updated**: March 14, 2026  
**Azure CLI Version**: 2.40+  
**Status**: ✅ Complete Reference
