# Quick Deployment Setup - Stop Re-uploading Everything!

## 🚀 Get Started in 3 Steps

### Step 1: Install the FTP Package
```bash
npm install basic-ftp --save-dev
```

### Step 2: Configure Your FTP Credentials

Run the setup wizard:
```bash
npm run deploy:setup
```

It will ask you for:
- **FTP Host**: Get this from Crazy Domains (usually `ftp.yourdomain.com`)
- **FTP Username**: Your FTP username from Crazy Domains
- **FTP Password**: Your FTP password
- **FTP Port**: Usually `21`
- **Remote Path**: Usually `/public_html`

Or manually create a `.env` file:
```
FTP_HOST=ftp.yourdomain.com
FTP_USER=your-username
FTP_PASSWORD=your-password
FTP_PORT=21
FTP_REMOTE_PATH=/public_html
```

### Step 3: Deploy Your Code!

Every time you make changes, just run:
```bash
npm run deploy
```

**That's it!** It will:
- ✅ Build your React app automatically
- ✅ Connect to your server
- ✅ Upload ONLY the files that changed
- ✅ Your site is live in seconds!

---

## 📝 Where to Get FTP Credentials

1. Log in to your **Crazy Domains account**
2. Go to **"My Products"** or **"Hosting"**
3. Find your hosting package and click **"Manage"**
4. Look for **"FTP Accounts"** or **"File Manager"**
5. You'll see your FTP details there

---

## 💡 Pro Tips

- **First deployment**: Takes a few minutes (uploads everything)
- **After that**: Only takes seconds (uploads changed files only!)
- **Safe**: It won't delete your existing files unless you manually remove them
- **Secure**: Your `.env` file is in `.gitignore` so your password stays private

---

## 🆘 Troubleshooting

### "Build directory not found"
Run `npm run build` first, then try deploying again.

### "Connection refused" or "Login failed"
- Double-check your FTP credentials
- Make sure FTP port is correct (usually 21)
- Contact Crazy Domains if you're not sure about your FTP details

### Files not updating?
- Clear your browser cache
- Check if you're looking at the right domain
- Verify the FTP_REMOTE_PATH is correct

---

## 🎯 Next Time You Want to Update Your Site:

1. Make your code changes
2. Run: `npm run deploy`
3. Done! ✨

No more deleting files, no more manual uploads, no more wasting time!
