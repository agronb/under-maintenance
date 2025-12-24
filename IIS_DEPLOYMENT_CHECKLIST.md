# IIS Deployment Checklist for KESCO Maintenance Page

## ✅ Pre-Deployment Checklist

- [ ] IIS is installed on Windows Server
- [ ] URL Rewrite Module is installed (CRITICAL)
- [ ] Have administrator access to IIS Manager
- [ ] Know the domain name or IP address for the site
- [ ] Have SSL certificate ready (optional but recommended)

## ✅ Deployment Steps

### 1. Copy Files to Server
- [ ] Copy entire `/app/frontend/build/` folder to server
- [ ] Verify `web.config` file is present in root
- [ ] Verify `index.html` file is present
- [ ] Verify `static/` folder with css/js files exists

### 2. IIS Configuration
- [ ] Create new website in IIS Manager
- [ ] Set physical path to your build folder location
- [ ] Configure port (80 for HTTP, 443 for HTTPS)
- [ ] Set hostname/domain binding
- [ ] Application Pool set to "No Managed Code"

### 3. Permissions
- [ ] IIS_IUSRS has Read & Execute permissions
- [ ] IUSR has Read permissions
- [ ] Test folder access

### 4. URL Rewrite
- [ ] URL Rewrite icon visible in IIS Manager
- [ ] web.config rules active
- [ ] No rewrite errors in IIS logs

### 5. Testing
- [ ] Website starts without errors
- [ ] Navigate to homepage - maintenance page loads
- [ ] KESCO logo displays in top left
- [ ] "PREMIUM" text is visible and glowing
- [ ] "Under Maintenance" text displays
- [ ] Animations working (floating particles, glow effects)
- [ ] Page responsive on mobile devices
- [ ] Browser console shows no errors

## ✅ Post-Deployment

- [ ] DNS configured to point to IIS server
- [ ] SSL certificate installed (if using HTTPS)
- [ ] Monitoring configured
- [ ] Backup of deployment files created

## 📦 Files Ready for Deployment

**Location**: `/app/frontend/build/`

**Total Size**: ~86 KB (gzipped)

**Critical Files**:
- `index.html` - Main page
- `web.config` - IIS routing configuration
- `static/css/` - Stylesheets
- `static/js/` - JavaScript bundle
- `manifest.json` - Web app manifest

## 🚨 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Blank page | Install URL Rewrite Module |
| 404 errors | Check web.config exists |
| CSS not loading | Fix file permissions |
| Logo not showing | Verify internet connectivity |
| Animations broken | Check JS files loaded in browser console |

## 📞 Quick Reference

- **Build Location**: `/app/frontend/build/`
- **Deployment Guide**: `/app/IIS_DEPLOYMENT_GUIDE.md`
- **Web Config**: `/app/frontend/build/web.config`
- **URL Rewrite Module**: https://www.iis.net/downloads/microsoft/url-rewrite

---

**Status**: ✅ Production build complete and ready for IIS deployment
**Next Step**: Follow the detailed guide in `IIS_DEPLOYMENT_GUIDE.md`
