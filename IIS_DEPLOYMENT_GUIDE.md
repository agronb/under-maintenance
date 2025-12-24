# KESCO Premium Maintenance Page - IIS Deployment Guide

## 📦 Deployment Package Location
Your production build is ready at: `/app/frontend/build/`

## 🚀 IIS Deployment Steps

### Prerequisites
1. **IIS Installed** on your Windows Server
2. **URL Rewrite Module** installed for IIS
   - Download from: https://www.iis.net/downloads/microsoft/url-rewrite
   - This is REQUIRED for the React app to work properly

### Step 1: Prepare IIS
1. Open **IIS Manager**
2. Create a new website or use existing one:
   - Right-click on **Sites** → **Add Website**
   - **Site name**: KESCO-Maintenance (or your preferred name)
   - **Physical path**: Point to where you'll copy the build files
   - **Port**: 80 (or your preferred port)
   - **Host name**: Your domain (e.g., kesco.com)

### Step 2: Deploy Files
1. Copy **ALL files** from `/app/frontend/build/` to your IIS website's physical path
   
   Files to copy:
   ```
   /app/frontend/build/
   ├── index.html
   ├── web.config (IMPORTANT - IIS configuration)
   ├── static/
   │   ├── css/
   │   ├── js/
   │   └── media/
   ├── manifest.json
   ├── robots.txt
   └── favicon.ico
   ```

2. **Important**: Make sure `web.config` file is copied - this contains routing rules

### Step 3: Configure IIS Application Pool
1. In IIS Manager, go to **Application Pools**
2. Select your app pool (or create new one)
3. Set **.NET CLR Version** to: **No Managed Code** (since it's static files)
4. Set **Managed Pipeline Mode** to: **Integrated**

### Step 4: Set Permissions
1. Right-click on your website folder
2. Properties → Security tab
3. Add **IIS_IUSRS** group with **Read & Execute** permissions
4. Add **IUSR** user with **Read** permissions

### Step 5: Verify URL Rewrite Module
1. In IIS Manager, click on your website
2. Look for **URL Rewrite** icon in the Features View
3. If not present, install it from: https://www.iis.net/downloads/microsoft/url-rewrite

### Step 6: Test Deployment
1. Restart IIS or your specific website:
   - In IIS Manager, right-click website → **Manage Website** → **Restart**
2. Open browser and navigate to your domain
3. You should see the KESCO Premium maintenance page with:
   - ✅ KESCO logo (top left, with glow animation)
   - ✅ Large "PREMIUM" text (glowing)
   - ✅ "Under Maintenance" subtitle
   - ✅ Floating particles and animations
   - ✅ Dark gradient background

## 🔧 Troubleshooting

### Problem: Blank page or 404 errors
**Solution**: Make sure URL Rewrite module is installed and web.config is in the root

### Problem: CSS/JS files not loading
**Solution**: 
1. Check file permissions (IIS_IUSRS needs read access)
2. Verify MIME types are set correctly (web.config handles this)

### Problem: Logo image not showing
**Solution**: The logo is loaded from external URL, ensure server has internet access

### Problem: Animations not working
**Solution**: Make sure JavaScript files loaded correctly (check browser console for errors)

## 📝 Server Requirements
- **OS**: Windows Server 2012+ or Windows 10+
- **IIS**: Version 7.5 or higher
- **URL Rewrite Module**: Version 2.0 or higher
- **Disk Space**: ~100 MB (for application files)
- **Internet Access**: Required for external logo asset

## 🌐 DNS Configuration
Point your domain's A record to your IIS server's IP address:
```
Type: A
Name: @ (or subdomain)
Value: Your Server IP
TTL: 3600
```

## 📱 Mobile/Responsive
The maintenance page is fully responsive and works on:
- Desktop browsers (Chrome, Firefox, Edge, Safari)
- Tablets (iPad, Android tablets)
- Mobile devices (iPhone, Android phones)

## 🔒 HTTPS Configuration (Recommended)
1. Obtain SSL certificate for your domain
2. In IIS Manager, select your website
3. Right-click → **Edit Bindings**
4. Add **https** binding on port 443
5. Select your SSL certificate

## 📊 Performance
- **Build size**: ~86 KB (gzipped)
- **Load time**: < 1 second (typical)
- **Browser caching**: Enabled via IIS configuration

## 🎨 What You're Deploying
- Single-page React application
- No backend required
- No database required
- Purely static HTML/CSS/JS files
- Self-contained maintenance page

## 🆘 Need Help?
If you encounter issues:
1. Check IIS logs: `C:\inetpub\logs\LogFiles`
2. Check Windows Event Viewer
3. Verify URL Rewrite module is working
4. Test with different browsers

---

**Deployment Package Ready**: `/app/frontend/build/`
**Configuration File**: `web.config` (included in build folder)
**Deployment Type**: Static Files (No backend/database needed)
