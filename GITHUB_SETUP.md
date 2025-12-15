# GitHub Repository Setup

Your code is ready to push to GitHub! Follow these simple steps:

## Option 1: Using GitHub Website (Easiest)

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Fill in the details:
   - **Repository name:** `car-booking-form`
   - **Description:** `Car Service Booking Form - Standalone booking application with secure backend for MechanicDesk integration`
   - **Visibility:** Public (or Private if you prefer)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click "Create repository"

### Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Use these:

```bash
cd "/Users/jairam/Downloads/booker jai 4"

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/car-booking-form.git

# Push to GitHub
git push -u origin main
```

**Example:** If your GitHub username is `jairam123`, the command would be:
```bash
git remote add origin https://github.com/jairam123/car-booking-form.git
git push -u origin main
```

---

## Option 2: Using GitHub CLI (If you have it installed)

```bash
cd "/Users/jairam/Downloads/booker jai 4"

# Install GitHub CLI first (if not installed)
brew install gh

# Authenticate
gh auth login

# Create repo and push
gh repo create car-booking-form --public --source=. --description "Car Service Booking Form with secure backend" --push
```

---

## Option 3: Using SSH (If you have SSH keys set up)

```bash
cd "/Users/jairam/Downloads/booker jai 4"

# Create repository on GitHub first (https://github.com/new)

# Then add remote with SSH
git remote add origin git@github.com:YOUR_USERNAME/car-booking-form.git

# Push to GitHub
git push -u origin main
```

---

## What's Already Done ✅

- ✅ Git repository initialized
- ✅ All files added and committed
- ✅ .gitignore configured (excludes .env, .vercel, logs, etc.)
- ✅ README.md updated with complete documentation
- ✅ Commit message includes features and credits

## What's in the Repository

- 41 files total
- 5,401 lines of code
- Complete booking application
- WordPress integration files
- API backend functions
- Documentation and examples

## After Pushing to GitHub

Once pushed, your repository will include:

1. **README.md** - Complete project documentation
2. **index.html** - Main booking application (3,213 lines)
3. **booking-embed-popup.js** - WordPress embed script
4. **wordpress-integration.html** - Integration guide
5. **api/** - Secure serverless functions
6. **assets/** - All images and static files
7. **Documentation** - DEPLOYMENT.md, CLAUDE.md

## Connect Vercel to GitHub (Optional)

After pushing to GitHub, you can connect Vercel:

1. Go to https://vercel.com/dashboard
2. Click "Import Project"
3. Select your GitHub repository: `car-booking-form`
4. Vercel will auto-deploy on every push to main branch
5. Add environment variables in Vercel dashboard:
   - `HENDRA_TOKEN`
   - `WOOLLOONGABBA_TOKEN`
   - `ZAPIER_WEBHOOK_URL` (optional)

## Need Help?

If you get errors:

**"Permission denied"**
- Use HTTPS method (Option 1) and enter your GitHub credentials when prompted

**"Repository not found"**
- Make sure you created the repository on GitHub first
- Check you're using the correct username

**"Authentication failed"**
- Generate a Personal Access Token at https://github.com/settings/tokens
- Use the token as your password when pushing

---

**Ready to push!** Just run the commands from Option 1 above.
