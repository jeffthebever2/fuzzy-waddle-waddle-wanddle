# ❄️ Snow Day Dashboard - Quick Start Guide

## 📦 Complete Repository Contents

```
snow-day-dashboard/
│
├── 📄 index.html                    # Main app entry point
├── ⚙️ config.js                     # API keys (optional)
├── 📋 config.example.js             # Config template
├── 📖 README.md                     # Full documentation
├── 📜 LICENSE                       # MIT License
├── 🤝 CONTRIBUTING.md               # Contribution guide
├── 📊 STRUCTURE.md                  # Detailed architecture
├── 🚀 QUICKSTART.md                 # This file
├── 📦 package.json                  # Dev dependencies (optional)
├── 🚫 .gitignore                    # Git ignore rules
│
├── .github/workflows/
│   └── deploy.yml                   # Auto-deploy to GitHub Pages
│
├── assets/                          # Core application code
│   ├── styles.css                   # Complete styling (800 lines)
│   ├── app.js                       # UI & routing (900 lines)
│   ├── api.js                       # Weather APIs (550 lines)
│   ├── model.js                     # Prediction model (550 lines)
│   └── storage.js                   # Data persistence (350 lines)
│
└── extras/                          # Optional features
    ├── worker-sms.js                # SMS via Cloudflare Worker
    └── wrangler.toml                # Worker config
```

**Total Files:** 18  
**Total Lines of Code:** ~3,200  
**Bundle Size:** ~150 KB uncompressed  
**Dependencies:** None (Chart.js loaded from CDN)

---

## 🚀 Instant Deploy (5 Minutes)

### Option 1: GitHub Pages (Recommended)

1. **Create GitHub Repository**
   ```bash
   # Create new repo on GitHub, then:
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/snow-day-dashboard.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: "GitHub Actions"
   - Workflow will auto-deploy on push

3. **Access Your Dashboard**
   - https://yourusername.github.io/snow-day-dashboard
   - Ready in ~1 minute!

### Option 2: Local Development

```bash
# Serve with any static server
npx serve
# or
python -m http.server 8000
# or
php -S localhost:8000

# Open browser
open http://localhost:8000
```

---

## ⚙️ Configuration (Optional)

The dashboard works perfectly **without any configuration**. All APIs are free and require no keys.

### To Add Optional API Keys (for backup providers):

1. **Copy config template**
   ```bash
   cp config.example.js config.js
   ```

2. **Get free API keys** (optional):
   - [Pirate Weather](https://pirateweather.net/) - 1000 calls/day free
   - [WeatherAPI](https://www.weatherapi.com/) - 1M calls/month free
   - [Tomorrow.io](https://www.tomorrow.io/) - 500 calls/day free

3. **Add keys to config.js**
   ```javascript
   window.CONFIG = {
     pirateWeatherKey: 'your-key-here',
     weatherApiKey: 'your-key-here',
     tomorrowApiKey: 'your-key-here'
   };
   ```

4. **Refresh the page** - Keys will be used as backup sources

---

## 📱 Usage Guide

### Dashboard Page
- **Snow Day Probability** - 0-100% likelihood
- **Confidence Level** - Data quality indicator
- **Recommendation** - No delay / Delay possible / Closing likely
- **Why Panel** - Detailed factor breakdown
- **Timeline** - Hour-by-hour conditions
- **Severe Weather** - Ice, wind chill, power outage risks

### Forecast Page
- Hourly charts (temperature, snow, wind)
- 48-hour detailed forecast table

### History Page
- Tracks all predictions over time
- Shows probability trends
- Export history for analysis

### Settings Page
- Change school district and location
- Customize decision thresholds
- Add API keys
- Configure cache duration
- Export/import data

### Developer Page
- Model weights and thresholds
- Adding new weather providers
- SMS notification setup
- Storage statistics

---

## 🎯 Customization

### Change Location (Your School District)

1. Go to **Settings**
2. Update:
   - District Name: "Your School District"
   - Latitude: 40.7128 (decimal degrees)
   - Longitude: -74.0060 (decimal degrees)
   - Timezone: America/New_York
3. Click **Save**

### Tune Prediction Model

Edit `assets/model.js`:

```javascript
const WEIGHTS = {
  snowAccumulation: 0.30,  // Increase if snow is critical
  iceRisk: 0.25,           // Increase for areas with poor ice treatment
  temperature: 0.20,       // Increase for colder climates
  timing: 0.15,            // Increase if morning timing is critical
  wind: 0.10               // Increase for areas with drifting issues
};
```

### Add More Weather Providers

See `STRUCTURE.md` → "Extending the Dashboard" section

---

## 🔧 Advanced Features

### SMS Notifications (Optional)

**Option A: Cloudflare Worker (Recommended)**

1. Install Wrangler:
   ```bash
   npm install -g wrangler
   ```

2. Setup credentials:
   ```bash
   cd extras
   wrangler login
   wrangler secret put TWILIO_ACCOUNT_SID
   wrangler secret put TWILIO_AUTH_TOKEN
   ```

3. Edit `wrangler.toml` with your Twilio phone number

4. Deploy:
   ```bash
   wrangler publish
   ```

5. Update `config.js` with worker URL

**Option B: Email-to-SMS (Free)**

Use carrier gateways:
- Verizon: `5551234567@vtext.com`
- AT&T: `5551234567@txt.att.net`
- T-Mobile: `5551234567@tmomail.net`

---

## 📊 How It Works

### Data Sources (Priority Order)

1. **Open-Meteo** (Primary) - No key, unlimited
2. **National Weather Service** (Backup 1) - No key, US only
3. **Pirate Weather** (Backup 2) - Optional key
4. **WeatherAPI** (Backup 3) - Optional key
5. **Tomorrow.io** (Backup 4) - Optional key

**Automatic Failover:** If one source fails, automatically tries the next

### Prediction Algorithm

```
Probability = 
  (Snow Score × 30%) +
  (Ice Risk × 25%) +
  (Temperature × 20%) +
  (Timing × 15%) +
  (Wind × 10%)
```

**Factors:**
- **Snow**: Accumulation overnight + morning
- **Ice**: Freezing rain, black ice conditions
- **Temperature**: Morning average + wind chill
- **Timing**: When weather hits (overnight vs. commute)
- **Wind**: Speed + drifting potential

### Confidence Calculation

Starts at 100%, reduced by:
- Data source disagreements (-15% each)
- Long forecast lead time (-5% per day beyond 2)
- Missing data (-10%)
- Using backup APIs (-5% per level)

---

## 🐛 Troubleshooting

### "No data available"
- **Check internet connection** - Needs network for initial fetch
- **Try refreshing** - May be temporary API issue
- **Check console** - F12 → Console tab for error details

### Predictions seem inaccurate
- **Calibrate for your district** - Edit weights in `model.js`
- **Track actual outcomes** - Use History to improve over time
- **Check data source** - Is it using backup providers?

### Charts not showing
- **Check browser console** - F12 → Console
- **Verify Chart.js loads** - Should load from CDN
- **Clear cache** - Hard refresh (Ctrl+Shift+R)

### Settings not saving
- **Check LocalStorage** - Must be enabled
- **Check browser privacy settings** - Some modes block storage
- **Export data** - Backup before troubleshooting

---

## 📈 Next Steps

### For Users
1. Deploy to GitHub Pages
2. Customize for your district
3. Track accuracy over time
4. Share with your school community

### For Developers
1. Read `CONTRIBUTING.md`
2. Check `STRUCTURE.md` for architecture
3. Add features you need
4. Submit pull requests!

### Improvements to Consider
- [ ] Machine learning model (replace heuristic)
- [ ] Historical calibration data
- [ ] Multiple district support
- [ ] Push notifications (via service worker)
- [ ] Dark mode
- [ ] Internationalization
- [ ] Mobile app (PWA)
- [ ] School closure decision tracking

---

## 📞 Support

- **Documentation**: Read README.md and STRUCTURE.md
- **Issues**: Open GitHub issue
- **Questions**: GitHub Discussions
- **Contributing**: See CONTRIBUTING.md

---

## 📄 License

MIT License - Free to use, modify, and distribute

---

## 🎉 You're Ready!

Your Snow Day Dashboard is **fully functional** and ready to deploy. 

No build process, no database, no server - just upload and go!

**Happy forecasting! ❄️**
