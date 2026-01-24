# Deployment Guide for Crazy Domains

## Method 1: Automated FTP Deploy Script (Recommended - No Manual Re-upload!)

This method automatically builds your project and uploads **ONLY changed files** to your server, so you don't have to delete and re-upload everything each time.

### First-Time Setup

1. **Install the FTP deployment package:**
   ```bash
   npm install basic-ftp --save-dev
   ```

2. **Configure your FTP credentials:**
   ```bash
   npm run deploy:setup
   ```
   This will ask for your FTP details and create a `.env` file.

   Or manually create a `.env` file in your project root:
   ```
   FTP_HOST=ftp.yourdomain.com
   FTP_USER=your-ftp-username
   FTP_PASSWORD=your-ftp-password
   FTP_PORT=21
   FTP_REMOTE_PATH=/public_html
   ```

3. **Get your FTP credentials from Crazy Domains:**
   - Log in to Crazy Domains control panel
   - Go to "Hosting" → "FTP Accounts"
   - Copy your FTP host, username, and password

### Deploy Your Code (Every Time You Make Changes)

Just run one command:
```bash
npm run deploy
```

This will:
- ✅ Build your React app
- ✅ Connect to your server
- ✅ Upload ONLY new/changed files
- ✅ Skip unchanged files (saving time!)

**That's it!** Your site will be updated in seconds, not minutes.

---

## Method 2: Manual FTP/SFTP Upload with Sync

### Step 1: Get Your FTP Credentials
1. Log in to your Crazy Domains control panel
2. Go to "Hosting" → "FTP Accounts" or "File Manager"
3. Note down:
   - FTP Host/Server: (usually ftp.yourdomain.com or your server IP)
   - FTP Username
   - FTP Password
   - FTP Port: (usually 21 for FTP, 22 for SFTP)

### Step 2: Connect via FTP Client
Use an FTP client like:
- **FileZilla** (Free): https://filezilla-project.org/
- **Cyberduck** (Free): https://cyberduck.io/
- **WinSCP** (Windows): https://winscp.net/

### Step 3: Upload Files (Smart Sync Method)

**Using FileZilla (Recommended - Uploads Only Changed Files):**
1. Connect to your server using the FTP credentials
2. Navigate to your website's root directory (usually `public_html` or `www`)
3. On your local side, navigate to the `build` folder
4. **Use Directory Comparison:**
   - In FileZilla, go to: `View` → `Directory Comparison` → `Enable`
   - FileZilla will highlight files that are different
   - Right-click and select "Upload" to upload only changed files
5. Or simply drag and drop from `build` folder to server, and FileZilla will ask if you want to overwrite - click "Overwrite if newer"

**Manual Method (Not Recommended - Slower):**
1. **Delete old files** (time-consuming):
   - Delete all existing files in the root directory
   - Keep any `.htaccess` file if you have one
2. Upload **ALL contents** from the `build` folder to the root directory
   - Upload: `index.html`, `manifest.json`, `robots.txt`
   - Upload: `assets/` folder (entire folder)
   - Upload: `static/` folder (entire folder)

### Step 4: Verify
- Visit your website URL
- Check if the site loads correctly

---

## Method 3: Git-FTP (Uses Git to Track Changes)

If you want Git to automatically detect which files changed and upload only those via FTP:

### Setup:
```bash
# Install git-ftp (Mac with Homebrew)
brew install git-ftp

# Or install via curl
curl https://raw.githubusercontent.com/git-ftp/git-ftp/master/git-ftp > /usr/local/bin/git-ftp
chmod +x /usr/local/bin/git-ftp
```

### Configure:
```bash
git config git-ftp.url ftp://ftp.yourdomain.com/public_html
git config git-ftp.user your-ftp-username
git config git-ftp.password your-ftp-password
```

### Deploy (Every Time):
```bash
npm run build
git ftp push --syncroot build/
```

This will upload only files that changed since your last deployment!

---

## Method 4: Git Deployment (If SSH Access Available)

### Step 1: Check SSH Access
1. Log in to Crazy Domains control panel
2. Check if SSH access is enabled
3. Get your SSH credentials

### Step 2: Clone Repository on Server
```bash
ssh username@your-server.com
cd public_html
git clone https://github.com/Hagop1998/Truck_Jetis.git temp
cd temp/truck_project
npm install
npm run build
cp -r build/* ../../
cd ../..
rm -rf temp
```

### Step 3: Set Up Auto-Deploy (Optional)
Create a script to automatically pull and build:
```bash
#!/bin/bash
cd /path/to/public_html
git pull origin main
cd truck_project
npm install
npm run build
cp -r build/* ../
```

---

## Important Notes:

1. **File Permissions**: Make sure files have correct permissions (usually 644 for files, 755 for folders)

2. **.htaccess for React Router**: If you're using React Router, create/update `.htaccess` file in root:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

3. **Build Folder Location**: Always upload from the `build` folder, NOT the `src` folder

4. **Asset Paths**: The build assumes hosting at root (`/`). If hosting in a subfolder, update `homepage` in `package.json`

---

## Quick Deploy Script (If you have SSH access)

Save this as `deploy.sh`:
```bash
#!/bin/bash
echo "Building project..."
npm run build
echo "Build complete!"
echo "Now upload the build folder contents via FTP to your server"
```
