# 🚗 Car Service Booking Form

A standalone booking web application with secure serverless backend for MechanicDesk integration. Designed for easy WordPress integration via popup embed script.

## 🌐 Live Demo

- **Booking Form:** https://booker-jai-4.vercel.app
- **WordPress Integration Guide:** https://booker-jai-4.vercel.app/wordpress-integration.html
- **Test Page:** https://booker-jai-4.vercel.app/wordpress-test.html

## ✨ Features

- ✅ Standalone booking page (no modal overlay)
- ✅ Secure backend API (tokens hidden from frontend)
- ✅ MechanicDesk integration for two workshops
- ✅ WordPress popup embed script
- ✅ Responsive design (card on desktop, full-width on mobile)
- ✅ PostMessage communication with parent window
- ✅ Optional Zapier webhook integration

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Click "Deploy with Vercel" button
2. Connect your GitHub repository
3. Add environment variables (see below)
4. Deploy!

## 🔐 Environment Variables (Required)

Add these in Vercel Project Settings → Environment Variables:

```bash
HENDRA_TOKEN=your_hendra_token_here
WOOLLOONGABBA_TOKEN=your_woolloongabba_token_here
ZAPIER_WEBHOOK_URL=https://hooks.zapier.com/your/webhook  # Optional
```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Create .env file with your tokens
cp .env.example .env
nano .env

# Run local development server
node local-server.js
```

Access at: http://localhost:3000

## 📁 Project Structure

```
.
├── index.html                    # Main booking application
├── booking-embed-popup.js        # WordPress embed script
├── wordpress-integration.html    # Integration documentation
├── wordpress-test.html           # Test page
├── assets/                       # Images and static files
├── api/                          # Vercel serverless functions
│   ├── unavailable-days.js       # Proxy for MechanicDesk API
│   ├── create-booking.js         # Proxy for booking creation
│   └── webhook.js                # Optional Zapier webhook
├── vercel.json                   # Vercel deployment config
├── package.json                  # npm configuration
├── local-server.js               # Local development server
└── .env                          # Environment variables (gitignored)
```

## 🔌 WordPress Integration

### Step 1: Add Script to Header

Add this to your WordPress theme header (before `</head>`):

```html
<script src="https://booker-jai-4.vercel.app/booking-embed-popup.js"></script>
```

### Step 2: Add Booking Button

Add a button anywhere on your site:

```html
<button onclick="openBooking()">Book Your Service</button>
```

Or use the auto-attach attribute:

```html
<button data-open-booking>Book Now</button>
```

### Complete Documentation

Visit https://booker-jai-4.vercel.app/wordpress-integration.html for:
- Detailed setup instructions
- Button styling examples
- Troubleshooting guide
- Advanced JavaScript control

## 🛠️ API Endpoints

Once deployed, your backend provides these secure endpoints:

### Get Unavailable Days
```
GET /api/unavailable-days?workshop={id}&in_days={days}
```

### Create Booking
```
POST /api/create-booking
Content-Type: application/json

{
  "workshop": "hendra",
  "service_id": "123",
  "date": "2025-01-15",
  "time": "10:00",
  "customer": { ... },
  "vehicle": { ... }
}
```

### Send to Webhook (Optional)
```
POST /api/webhook
Content-Type: application/json

{
  "webhook_url": "https://hooks.zapier.com/...",
  ...booking data
}
```

## 🏗️ Architecture

### Standalone Page Design

The booking form is a **standalone page** (not a modal), following Avenue's architecture pattern:

- **Direct Access:** Visit the URL to see the booking form immediately
- **WordPress Integration:** The embed script opens the page in a popup window
- **No Modal Overlay:** Clean, single-purpose page design
- **Responsive Layout:** Card style on desktop (950px), full-width on mobile

### Security Model

- API tokens stored in Vercel environment variables
- Frontend makes requests to `/api/*` endpoints (same origin)
- Backend proxies requests to MechanicDesk with secure tokens
- No sensitive credentials exposed to the browser

### Communication Flow

```
WordPress Site
    ↓ (clicks button)
    ↓ openBooking()
    ↓
Popup Window (booker-jai-4.vercel.app)
    ↓ (user completes booking)
    ↓ postMessage("closeBooking")
    ↓
Parent Window closes popup
```

## 📱 How It Works

1. **User clicks booking button** on WordPress site
2. **Popup window opens** (1000x800px, centered)
3. **Booking form appears** immediately (no extra clicks)
4. **User completes booking** through 6-step flow
5. **X button sends postMessage** to parent window
6. **Parent window closes popup**

## 🔧 Customization

### Change Workshop Configuration

Edit `index.html` line ~1666:

```javascript
const MD_WORKSHOPS = [
  {
    id: "hendra",
    label: "Hendra",
    address: "238 Nudgee Rd, Hendra QLD 4011",
    image: "...",
  },
  // Add more workshops here
];
```

### Customize Styling

Edit CSS in `index.html` starting at line ~20. Key classes:

- `.a-shell` - Main container card
- `.a-rail` - Left sidebar
- `.a-body` - Main form area
- `.a-step` - Step content

### Modify Popup Size

Edit `booking-embed-popup.js` line ~12:

```javascript
const width = 1000;  // Change popup width
const height = 800;  // Change popup height
```

## 🐛 Troubleshooting

### API Calls Failing
- ✅ Check environment variables are set in Vercel dashboard
- ✅ Verify workshop IDs match: `hendra`, `woolloongabba` (lowercase)
- ✅ Check MechanicDesk API tokens are valid

### Popup Blocked
- ✅ Browser popup blockers may interfere
- ✅ Script shows alert asking user to allow popups
- ✅ Ensure script is called from a user interaction (click)

### Script Not Loading
- ✅ Verify script tag is in WordPress header
- ✅ Check browser console (F12) for errors
- ✅ Ensure URL is correct: `https://booker-jai-4.vercel.app/booking-embed-popup.js`

### Button Not Working
- ✅ Check function name: `openBooking()` (camelCase, with parentheses)
- ✅ Verify script loaded before button is clicked
- ✅ Check browser console for JavaScript errors

## 📜 License

MIT License - Feel free to use and modify for your needs.

## 🤝 Support

For issues or questions:
1. Check the WordPress integration guide: https://booker-jai-4.vercel.app/wordpress-integration.html
2. Review browser console for error messages
3. Test with the test page: https://booker-jai-4.vercel.app/wordpress-test.html

---

**Built with ❤️ for seamless vehicle service bookings**
