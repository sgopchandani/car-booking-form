# Deployment Guide - Step by Step

## Step 1: Apply Frontend Changes

Open `index.html` and make these 7 minimal changes:

### 1.1 Remove tokens from MD_WORKSHOPS (line ~1671 and ~1680)
```javascript
// Remove these two lines:
token: "bc7158e959c07c899d3ad95ea195dd30448dd268",
token: "cb34cea9a611eab94576fd50941e95631f7fa450",
```

### 1.2 Add API_BASE constant (after line ~1732, after ADDONS array)
```javascript
// API Base URL - change to your Vercel deployment URL
const API_BASE = window.location.origin; // Uses same domain (works for Vercel)
```

### 1.3 Update mdGetUnavailableDays (line ~1889)
**REPLACE** the entire function:
```javascript
async function mdGetUnavailableDays(inDays = 60) {
  const url = `${API_BASE}/api/unavailable-days?workshop=${encodeURIComponent(
    state.workshop
  )}&in_days=${inDays}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch unavailable days");
  return res.json();
}
```

### 1.4 Update mdCreateBooking (line ~1897)
**REPLACE** the entire function:
```javascript
async function mdCreateBooking(payload) {
  const res = await fetch(`${API_BASE}/api/create-booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      workshop: state.workshop, // Add workshop ID for backend
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Booking failed");
  }
  return res.json().catch(() => ({ ok: true }));
}
```

### 1.5 Update sendToWebhook (line ~1920)
**REPLACE** the fetch URL and add webhook_url to body:
```javascript
async function sendToWebhook(formData) {
  try {
    const res = await fetch(`${API_BASE}/api/webhook`, {  // ← Changed
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        webhook_url: getWebhookUrl(), // ← Added
        // ... rest of body stays the same
```

### 1.6 Remove state.token assignment (line ~2010)
```javascript
// Remove this line:
state.token = w.token;
```

### 1.7 Remove token from payload (line ~3000)
```javascript
const payload = {
  // Remove this line:
  token: state.token,
  // ... rest stays the same
```

### 1.8 Add iframe support (before closing `</script>` tag, around line ~3200)
```javascript
/* ==========================
 IFRAME SUPPORT (postMessage)
 ========================== */
// Listen for messages from parent window
window.addEventListener("message", (event) => {
  if (event.data === "closeBooking") {
    closeModal();
  }

  if (event.data?.action === "triggerCall" && event.data?.phone) {
    window.location.href = `tel:${event.data.phone}`;
  }
});

// Send booking events to parent window (if in iframe)
function notifyParent(eventName, data = {}) {
  if (window.parent !== window) {
    window.parent.postMessage(
      {
        source: "booking_form",
        event: eventName,
        data: data,
      },
      "*"
    );
  }
}

// Notify parent when booking opens/closes
const originalOpenModal = openModal;
const originalCloseModal = closeModal;

openModal = function () {
  originalOpenModal();
  notifyParent("booking_opened");
};

closeModal = function () {
  originalCloseModal();
  notifyParent("booking_closed");
};
```

### 1.9 Add booking completion notification (in submitBooking, after line ~3054)
Find this line:
```javascript
state.step = 5;
render();
```

Add immediately after:
```javascript
notifyParent("booking_completed", {
  workshop: state.workshop,
  service: state.selectedService
});
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

When prompted:
- **Set up and deploy?** Yes
- **Link to existing project?** No
- **What's your project's name?** car-booking-form (or your choice)
- **In which directory is your code located?** ./

### Option B: Deploy via GitHub

1. Push code to GitHub repository
2. Go to https://vercel.com/new
3. Import your repository
4. Click "Deploy"

## Step 3: Add Environment Variables

In Vercel Dashboard:

1. Go to your project
2. Click **Settings** → **Environment Variables**
3. Add these variables:

| Name | Value |
|------|-------|
| `HENDRA_TOKEN` | `bc7158e959c07c899d3ad95ea195dd30448dd268` |
| `WOOLLOONGABBA_TOKEN` | `cb34cea9a611eab94576fd50941e95631f7fa450` |
| `ZAPIER_WEBHOOK_URL` | Your Zapier webhook URL (optional) |

4. Click **Save**
5. **Redeploy** the project for changes to take effect

## Step 4: Test Your Deployment

Visit your Vercel URL (e.g., `https://car-booking-form.vercel.app`)

Test checklist:
- [ ] Workshop selection works
- [ ] Service selection shows all services
- [ ] Calendar shows unavailable days
- [ ] Form submission succeeds
- [ ] Success screen displays

## Step 5: Update for Production (Optional)

If deploying to a custom domain, update `API_BASE` in index.html:

```javascript
// For custom domain:
const API_BASE = "https://your-domain.com";

// OR keep dynamic:
const API_BASE = window.location.origin;
```

## Troubleshooting

### API calls return 500 errors
- **Cause**: Environment variables not set
- **Fix**: Add tokens in Vercel dashboard, then redeploy

### Booking creation fails with "Invalid workshop"
- **Cause**: Workshop ID mismatch
- **Fix**: Ensure workshop IDs are exactly `hendra` or `woolloongabba` (lowercase)

### Webhook not sending
- **Cause**: ZAPIER_WEBHOOK_URL not set
- **Fix**: This is optional - booking still works. Add env var if needed.

### CORS errors in console
- **Cause**: Backend not allowing cross-origin requests
- **Fix**: API functions already include CORS headers. Check browser console for details.

## File Structure After Changes

```
booker jai 4/
├── index.html          ← Modified (7 small changes)
├── assets/             ← Unchanged
├── api/                ← New
│   ├── unavailable-days.js
│   ├── create-booking.js
│   └── webhook.js
├── vercel.json         ← New
├── package.json        ← New
├── .env.example        ← New
├── .gitignore          ← New
├── README.md           ← New
├── CLAUDE.md           ← Existing (updated rules)
└── DEPLOYMENT.md       ← This file
```

## Next Steps

1. **Test thoroughly** in staging
2. **Update iframe embeds** on your website
3. **Monitor** Vercel function logs for errors
4. **Set up custom domain** (optional)

## Support

- Vercel Docs: https://vercel.com/docs
- MechanicDesk API: Check your workshop settings
- Zapier Webhooks: https://zapier.com/help/webhooks
