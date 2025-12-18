# 🏠 Local Development Setup

Complete guide to run and test the booking app locally without pushing to GitHub or Vercel.

---

## ✅ PREREQUISITES

You already have:
- ✅ Node.js installed
- ✅ `.env` file with API tokens
- ✅ `local-server.js` configured
- ✅ All dependencies in `package.json`

---

## 🚀 QUICK START (3 Steps)

### Step 1: Start Local Server

```bash
cd "/Users/jairam/Downloads/booker jai 4"
npm start
```

**Expected output:**
```
🚀 Local development server running!

   Local:    http://localhost:3000

📝 Environment variables loaded:
   HENDRA_TOKEN: ✓ Set
   WOOLLOONGABBA_TOKEN: ✓ Set
   ZAPIER_WEBHOOK_URL: ✗ Not set (optional)

Press Ctrl+C to stop
```

### Step 2: Open Browser

Visit: **http://localhost:3000**

### Step 3: Test

- Booking form should load
- Select workshop, service, date, time
- Fill customer details
- Submit booking

**That's it!** No Vercel, no GitHub needed.

---

## 🧪 TESTING IFRAME MODAL LOCALLY

### Option 1: Use Test Page

Open: **http://localhost:3000/wordpress-iframe-test.html**

Click "Book Your Service" button → Modal should open

### Option 2: Create Custom Test Page

Create `my-test.html` in project folder:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Local Modal Test</title>
  <!-- Point to local script -->
  <script>
    (function() {
      'use strict';
      const BOOKING_URL = 'http://localhost:3000/?embed=true';
      let modal = null;
      let iframe = null;

      function createModal() {
        if (modal) return;
        modal = document.createElement('div');
        modal.id = 'booking-modal-overlay';
        modal.style.cssText = `
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999999;
          align-items: center;
          justify-content: center;
        `;

        const container = document.createElement('div');
        container.style.cssText = `
          position: relative;
          width: 90%;
          max-width: 1000px;
          height: 90%;
          max-height: 800px;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        `;

        iframe = document.createElement('iframe');
        iframe.src = BOOKING_URL;
        iframe.style.cssText = `
          width: 100%;
          height: 100%;
          border: none;
        `;

        container.appendChild(iframe);
        modal.appendChild(container);
        document.body.appendChild(modal);

        modal.addEventListener('click', function(e) {
          if (e.target === modal) closeBooking();
        });
      }

      function openBooking() {
        createModal();
        modal.style.display = 'flex';
      }

      function closeBooking() {
        if (modal) modal.style.display = 'none';
      }

      window.addEventListener('message', function(event) {
        if (event.data === 'closeBooking') closeBooking();
      });

      window.openBooking = openBooking;
      window.closeBooking = closeBooking;
    })();
  </script>
</head>
<body>
  <h1>Local Iframe Modal Test</h1>
  <button onclick="openBooking()" style="background: #ff7a00; color: white; padding: 16px 32px; border: none; border-radius: 8px; cursor: pointer;">
    Open Booking
  </button>
</body>
</html>
```

Then visit: **http://localhost:3000/my-test.html**

---

## 📋 AVAILABLE URLS (Local)

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | Main booking page |
| `http://localhost:3000/?embed=true` | Embed mode (for iframe) |
| `http://localhost:3000/wordpress-iframe-test.html` | Iframe modal test |
| `http://localhost:3000/wordpress-test.html` | Popup test (deprecated) |

---

## 🔧 MAKING CHANGES

### Workflow:

1. **Edit files** (index.html, CSS, etc.)
2. **Save**
3. **Refresh browser** (Ctrl+R or Cmd+R)
4. **Test changes**

**No rebuild needed!** Static files load instantly.

### API Changes:

If you modify API files (`api/*.js`):

1. **Stop server** (Ctrl+C)
2. **Restart server** (`npm start`)
3. **Test API calls**

---

## 🐛 TROUBLESHOOTING

### Problem: Server won't start

**Error:** `Cannot find module 'http'`

**Solution:** You're using Node.js. The `http` module is built-in. Make sure you're running:
```bash
node local-server.js
```
or
```bash
npm start
```

---

### Problem: API calls fail (401/500)

**Check:**
1. `.env` file exists in project root
2. Tokens are correct:
   ```bash
   cat .env
   ```
3. Server loaded env vars (check startup output)

---

### Problem: Changes don't appear

**Solution:**
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear cache: F12 → Network tab → Disable cache
3. Check file was actually saved

---

### Problem: Modal doesn't open

**Check browser console (F12):**

**Expected:**
```
📱 Booking embed script loaded (iframe modal)
```

**If missing:**
- Script not loaded
- Check script path in HTML

---

## 📝 NPM COMMANDS

```bash
# Start local server
npm start

# Install dependencies (if needed)
npm install

# Run build (just echoes message, no actual build)
npm run build
```

---

## 🔒 ENVIRONMENT VARIABLES

Your `.env` file should have:

```bash
HENDRA_TOKEN=your_token_here
WOOLLOONGABBA_TOKEN=your_token_here
ZAPIER_WEBHOOK_URL=https://hooks.zapier.com/... # Optional
```

**Check tokens are loaded:**
```bash
npm start
```

Look for:
```
✓ Loaded environment variables from .env
HENDRA_TOKEN: ✓ Set
WOOLLOONGABBA_TOKEN: ✓ Set
```

---

## 🎯 TESTING CHECKLIST

Before pushing to Vercel/GitHub, test locally:

- [ ] Main booking page loads (`http://localhost:3000`)
- [ ] Can select workshop (Hendra/Woolloongabba)
- [ ] Can select service
- [ ] Calendar shows unavailable days
- [ ] Can select date and time
- [ ] Customer form validation works
- [ ] Can submit booking
- [ ] Success message appears
- [ ] Iframe modal opens/closes correctly
- [ ] No console errors (F12)

---

## 🚀 DEPLOY AFTER TESTING

Once local tests pass:

```bash
# Commit changes
git add .
git commit -m "Your changes description"

# Push to GitHub
git push origin main

# Deploy to Vercel (auto-deploys from GitHub)
# OR manually:
vercel --prod
```

---

## 💡 PRO TIPS

### Hot Reload (Manual)

Server doesn't auto-reload. To see changes:
1. Save file
2. Refresh browser

### Network Panel

Use F12 → Network to debug:
- API calls
- Response codes
- Timing

### Multiple Browsers

Test in:
- Chrome
- Safari
- Firefox
- Mobile view (F12 → Device toolbar)

### Port Already in Use

If port 3000 is busy:

Edit `local-server.js` line 28:
```javascript
const PORT = 3001; // Change to any free port
```

---

**You're all set!** Run `npm start` and start testing locally.
