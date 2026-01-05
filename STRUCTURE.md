# Snow Day Dashboard - Repository Structure

Complete file tree and descriptions for the entire project.

## Directory Structure

```
snow-day-dashboard/
│
├── index.html                   # Main application entry point
├── config.js                    # API keys configuration (works without keys)
├── config.example.js            # Template for API keys
├── README.md                    # Project documentation and setup guide
├── LICENSE                      # MIT License
├── CONTRIBUTING.md              # Contribution guidelines
├── STRUCTURE.md                 # This file
├── package.json                 # Optional dev dependencies
├── .gitignore                   # Git ignore rules
│
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions auto-deployment
│
├── assets/                      # Core application code
│   ├── styles.css               # All styles (responsive, accessible)
│   ├── app.js                   # UI rendering and routing
│   ├── api.js                   # Weather data fetching with failover
│   ├── model.js                 # Prediction algorithm
│   └── storage.js               # LocalStorage management
│
└── extras/                      # Optional serverless functionality
    ├── worker-sms.js            # Cloudflare Worker for SMS
    └── wrangler.toml            # Worker configuration
```

## File Descriptions

### Root Files

#### `index.html` (Main Application)
- Application shell with semantic HTML
- Sidebar navigation structure
- Canvas elements for Chart.js
- Links to all CSS and JS assets
- Accessible with proper ARIA labels
- Mobile-responsive viewport configuration

#### `config.js` (Configuration)
- API keys for optional weather providers
- Twilio credentials for SMS notifications
- Worker URL for serverless functions
- Works with all keys empty (uses free APIs)
- User should keep this file private if adding real keys

#### `config.example.js` (Configuration Template)
- Template showing all available config options
- Comments explaining how to get free API keys
- Safe to commit to version control
- Users copy this to config.js and add their keys

### Assets Directory

#### `assets/styles.css` (Styles - ~800 lines)
**Purpose:** Complete styling system for the dashboard

**Features:**
- CSS custom properties for theming
- Responsive grid layouts
- Mobile-first breakpoints (768px, 1024px)
- Dark mode support ready (via custom properties)
- Accessible focus states
- Loading animations
- Toast notifications
- Chart containers
- Card components
- Form styling
- Print-friendly styles

**Key Components:**
- `.sidebar` - Navigation with mobile toggle
- `.card` - Reusable content containers
- `.chart-container` - Chart.js wrappers
- `.why-panel` - Explanation sections
- `.timeline` - School day timeline
- `.factor-item` - Scoring factor display
- `.toast` - Notification system
- `.alert` - Warning/info banners

#### `assets/app.js` (Application Logic - ~900 lines)
**Purpose:** Main application controller, routing, and UI rendering

**Key Functions:**

```javascript
// Initialization and routing
init()                    // App startup
loadPage(pageName)        // Route handler
setupNavigation()         // Event listeners

// Page Renderers
renderDashboard()         // Main prediction view
renderForecast()          // Detailed hourly forecast
renderHistory()           // Prediction history
renderSettings()          // Configuration UI
renderDeveloper()         // Documentation
renderAbout()             // About page

// Components
renderProbabilityCard()   // Main prediction card
renderWhyPanel()          // Explanation section
renderTimeline()          // Hourly conditions
renderSevereWeather()     // Risk warnings
renderCharts()            // Chart.js rendering

// Utilities
showToast()               // Notifications
checkForUpdates()         // Periodic refresh
```

**State Management:**
- `currentPage` - Active route
- `currentPrediction` - Latest prediction object
- `weatherData` - Current weather data

#### `assets/api.js` (Weather Data - ~550 lines)
**Purpose:** Multi-provider weather data fetching with automatic failover

**Providers (in priority order):**
1. **Open-Meteo** (No key, primary)
   - `fetchOpenMeteo(lat, lon)`
   - Free, unlimited API
   - Global coverage

2. **National Weather Service** (No key, backup 1)
   - `fetchNWS(lat, lon)`
   - Official NOAA data
   - US only

3. **Pirate Weather** (Optional key, backup 2)
   - `fetchPirateWeather(lat, lon, key)`
   - Dark Sky API clone
   - 1000 calls/day free

4. **WeatherAPI.com** (Optional key, backup 3)
   - `fetchWeatherAPI(lat, lon, key)`
   - 1M calls/month free

5. **Tomorrow.io** (Optional key, backup 4)
   - `fetchTomorrowIO(lat, lon, key)`
   - 500 calls/day free

**Key Functions:**

```javascript
getWeatherData(forceRefresh)   // Main entry point
fetchWeatherData(lat, lon)     // Failover orchestrator
fetchWithTimeout(url, timeout) // Timeout wrapper
normalizeXXXData(data)         // Data standardization
checkProviderHealth()          // Health check all sources
```

**Data Format (Normalized):**
```javascript
{
  source: 'Provider Name',
  location: { lat, lon, elevation, timezone },
  hours: [{
    time: Date,
    temperature: Number,
    precipitation: Number,
    snowfall: Number,
    windSpeed: Number,
    windDirection: Number,
    humidity: Number,
    weatherCode: String
  }],
  updatedAt: Date,
  failoverLevel: Number,
  attemptedProviders: []
}
```

#### `assets/model.js` (Prediction Model - ~550 lines)
**Purpose:** Scoring algorithm and explanation generation

**Weights:**
```javascript
const WEIGHTS = {
  snowAccumulation: 0.30,  // 30%
  iceRisk: 0.25,           // 25%
  temperature: 0.20,       // 20%
  timing: 0.15,            // 15%
  wind: 0.10               // 10%
};
```

**Thresholds:**
```javascript
snow: { trace: 0.5, light: 2, moderate: 4, heavy: 6 }
temp: { icy: 32, cold: 20, veryCold: 10, extreme: 0 }
wind: { breezy: 15, windy: 25, dangerous: 35 }
windChill: { cold: 20, veryCold: 0, extreme: -20 }
```

**Time Windows:**
```javascript
overnight: 10pm - 6am
morning:   6am - 8am
commute:   6am - 9am
```

**Key Functions:**

```javascript
calculatePrediction(weatherData)    // Main prediction
calculateSnowScore(hours)           // Factor 1
calculateIceScore(hours)            // Factor 2
calculateTemperatureScore(hours)    // Factor 3
calculateTimingScore(hours)         // Factor 4
calculateWindScore(hours)           // Factor 5
generateExplanation(prediction)     // Human-readable text
calculateSevereWeather(prediction)  // Risk assessment
calculateWindChill(temp, wind)      // Utility
```

**Output Format:**
```javascript
{
  probability: 0-100,
  confidence: 0-100,
  recommendation: String,
  factors: {
    snow: { score, totalSnow, overnightSnow, ... },
    ice: { score, icyHours, freezingRainHours, ... },
    temperature: { score, avgTemp, windChill, ... },
    timing: { score, commutePrecip, ... },
    wind: { score, maxWind, hasDrifting, ... }
  },
  weatherData: Object,
  calculatedAt: Date
}
```

#### `assets/storage.js` (Data Persistence - ~350 lines)
**Purpose:** LocalStorage management for settings, cache, and history

**Storage Keys:**
- `snowday_settings` - User preferences
- `snowday_forecast_cache` - Last successful forecast
- `snowday_prediction_history` - Past predictions

**Key Functions:**

```javascript
// Settings
getSettings()              // Load with defaults
saveSettings(settings)     // Persist settings

// Cache
getCachedForecast()        // Get cached data
cacheForecast(data)        // Save forecast
clearCache()               // Remove cache

// History
getPredictionHistory()     // All predictions
addPredictionToHistory()   // Save new prediction
getLastPrediction()        // Most recent
calculateChange()          // Delta detection
clearHistory()             // Remove all
getHistoryGroupedByDate()  // For charts

// Utilities
exportData()               // Backup
importData(data)           // Restore
getStorageStats()          // Size metrics
```

**Settings Structure:**
```javascript
{
  district: {
    name: String,
    coordinates: { lat, lon },
    timezone: String
  },
  thresholds: {
    lowProbability: Number,
    mediumProbability: Number,
    highProbability: Number
  },
  notifications: {
    enabled: Boolean,
    significantChange: Number
  },
  caching: {
    duration: Number
  },
  apiKeys: {
    pirateWeather: String,
    weatherApi: String,
    tomorrowApi: String
  }
}
```

### Extras Directory

#### `extras/worker-sms.js` (Cloudflare Worker - ~250 lines)
**Purpose:** Serverless SMS notifications via Twilio

**Features:**
- Sends SMS using Twilio API
- CORS-enabled for client calls
- Rate limiting (configurable)
- Input validation
- Error handling

**Usage:**
```javascript
const response = await fetch(CONFIG.smsWorkerUrl, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    to: '+15551234567',
    message: 'Snow Day Alert: 85% probability'
  })
});
```

**Setup:**
```bash
cd extras
wrangler secret put TWILIO_ACCOUNT_SID
wrangler secret put TWILIO_AUTH_TOKEN
wrangler publish
```

#### `extras/wrangler.toml` (Worker Config)
**Purpose:** Cloudflare Workers configuration

**Contents:**
- Worker name and entry point
- Environment variables
- Secrets management
- Route configuration (optional)
- KV/Durable Objects bindings (optional)

### GitHub Actions

#### `.github/workflows/deploy.yml`
**Purpose:** Automated deployment to GitHub Pages

**Trigger:** Push to main branch or manual dispatch

**Steps:**
1. Checkout code
2. Configure GitHub Pages
3. Upload artifact
4. Deploy to Pages

**Requirements:**
- Enable GitHub Pages in repository settings
- Source: GitHub Actions

### Documentation

#### `README.md`
- Project overview
- Features list
- Setup instructions
- Configuration guide
- API documentation
- FAQ

#### `CONTRIBUTING.md`
- Development setup
- Code style guide
- PR process
- Feature request template
- Bug report template

#### `LICENSE`
- MIT License
- Copyright notice
- Permissions and limitations

## Data Flow

### Initialization
```
User loads page
  → App.init()
    → setupNavigation()
    → loadPage('dashboard')
      → renderDashboard()
        → WeatherAPI.getWeatherData()
          → Try provider 1 (Open-Meteo)
            → On fail, try provider 2 (NWS)
              → On fail, try provider 3, 4, 5...
                → All fail? Use cache
        → PredictionModel.calculatePrediction()
          → Calculate 5 factors
          → Generate explanation
          → Calculate severe weather
        → Storage.addPredictionToHistory()
        → Render UI components
```

### User Interaction
```
User clicks nav link
  → loadPage(pageName)
    → Render page-specific content
    → Setup page listeners
    → Render charts if needed

User changes settings
  → Form submit handler
    → Storage.saveSettings()
    → Show toast notification
    → Optionally refresh data
```

### Periodic Updates
```
Every 30 minutes
  → checkForUpdates()
    → WeatherAPI.getWeatherData(forceRefresh: true)
    → Calculate new prediction
    → Compare to current
    → If significant change, show toast
```

## Browser Storage

### LocalStorage Keys
```
snowday_settings           # ~1-2 KB
snowday_forecast_cache     # ~50-100 KB
snowday_prediction_history # ~10-50 KB (100 predictions max)
```

### Storage Lifecycle
```
Initial load
  → Read settings (or use defaults)
  → Read cache (if fresh, use; if stale, flag)
  → Fetch fresh data
  → Cache new data
  → Save prediction to history

Settings change
  → Update settings object
  → Save to localStorage
  → May trigger data refresh

History management
  → Keep last 100 predictions
  → Auto-delete entries > 30 days old
  → Export/import for backup
```

## Extending the Dashboard

### Add a New Page
1. Add nav link in `index.html`
2. Create `render{PageName}()` function in `app.js`
3. Add case in `loadPage()` switch
4. Create `setup{PageName}Listeners()` if needed
5. Add styles in `styles.css`

### Add a New Factor
1. Edit `model.js`
2. Add calculation function
3. Update WEIGHTS constant
4. Add to factors object in `calculatePrediction()`
5. Add UI representation in `renderWhyPanel()`

### Add a New Weather Provider
1. Edit `api.js`
2. Create `fetchProviderName()` function
3. Create `normalizeProviderNameData()` function
4. Add to providers array in priority order
5. Update README with provider info

### Add Machine Learning
1. Create new file `assets/ml.js`
2. Implement training function using history data
3. Export trained model (JSON)
4. Replace heuristic in `calculatePrediction()`
5. Add "ML Mode" toggle in Settings

## Performance Considerations

### Bundle Size
- Total: ~150 KB uncompressed
- HTML: ~5 KB
- CSS: ~25 KB
- JS: ~100 KB
- No build step needed
- All served as static files

### API Calls
- 1-4 per forecast update (with failover)
- Cached for 30 minutes (configurable)
- Honors stale-while-revalidate pattern

### LocalStorage
- Efficient JSON serialization
- Automatic cleanup of old data
- ~100 KB typical usage
- Max ~5 MB available

### Rendering
- Virtual DOM not needed (small app)
- Chart.js lazy loads
- Responsive images (none currently)
- No heavy frameworks

## Security

### Client-Side Only
- No server = no server vulnerabilities
- No database = no SQL injection
- No authentication = no credential issues

### API Keys
- Optional and user-managed
- Stored in localStorage (not cookies)
- Can be in config.js (user's responsibility to keep private)
- Not exposed in HTML

### CORS
- All APIs support CORS
- No proxy needed
- Direct browser requests

### Content Security
- No inline scripts (except config)
- External scripts from CDN (Chart.js)
- No user-generated HTML

## Testing Strategy

### Manual Testing Checklist
- [ ] Load without internet → shows cache
- [ ] Load without API keys → uses Open-Meteo
- [ ] Test all navigation links
- [ ] Test settings persistence
- [ ] Test history tracking
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Test chart rendering
- [ ] Test error states

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Future Testing
- Unit tests for model calculations
- Integration tests for API failover
- E2E tests for user flows
- Performance benchmarks
- Accessibility audits

---

**This structure enables a maintainable, scalable, and user-friendly snow day prediction system.**
