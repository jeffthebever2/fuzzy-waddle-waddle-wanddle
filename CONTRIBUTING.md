# Contributing to Snow Day Dashboard

Thank you for your interest in contributing! This guide will help you get started.

## Ways to Contribute

1. **Report bugs** - Open an issue with details and reproduction steps
2. **Suggest features** - Share your ideas for improvements
3. **Improve documentation** - Fix typos, add examples, clarify instructions
4. **Add weather providers** - Integrate new API sources
5. **Enhance the model** - Improve prediction accuracy
6. **Fix bugs** - Submit pull requests for known issues

## Getting Started

### Local Development

```bash
# Clone the repository
git clone https://github.com/yourusername/snow-day-dashboard.git
cd snow-day-dashboard

# Serve locally (any static server works)
npx serve
# or
python -m http.server 8000

# Open in browser
open http://localhost:8000
```

### Project Structure

```
snow-day-dashboard/
├── index.html              # Main app shell
├── config.js              # API keys configuration
├── assets/
│   ├── styles.css         # All styles
│   ├── app.js             # UI and routing
│   ├── api.js             # Weather data fetching
│   ├── model.js           # Prediction algorithm
│   └── storage.js         # LocalStorage management
├── extras/
│   ├── worker-sms.js      # Cloudflare Worker for SMS
│   └── wrangler.toml      # Worker configuration
└── README.md              # Documentation
```

## Development Guidelines

### Code Style

- Use ES6+ features (const/let, arrow functions, async/await)
- Keep functions small and focused
- Add JSDoc comments for complex functions
- Use meaningful variable names
- Follow existing code structure

### JavaScript

```javascript
// Good
async function fetchWeatherData(lat, lon) {
  const response = await fetch(url);
  const data = await response.json();
  return normalizeData(data);
}

// Avoid
function getData(x, y) {
  // unclear what x and y represent
}
```

### CSS

- Use CSS custom properties for colors and values
- Follow BEM-like naming for complex components
- Mobile-first responsive design
- Ensure accessibility (contrast, focus states)

### Adding a Weather Provider

1. Edit `assets/api.js`
2. Create fetch and normalize functions
3. Add to providers array with priority
4. Test failover behavior
5. Update README with new provider info

Example:

```javascript
async function fetchNewProvider(lat, lon, apiKey) {
  const url = `https://api.example.com/forecast?lat=${lat}&lon=${lon}`;
  const response = await fetchWithTimeout(url);
  return normalizeNewProviderData(await response.json());
}

function normalizeNewProviderData(data) {
  return {
    source: 'Provider Name',
    location: { lat, lon, timezone },
    hours: data.map(h => ({
      time: new Date(h.timestamp),
      temperature: h.temp,
      // ... other fields
    })),
    updatedAt: new Date()
  };
}
```

### Improving the Prediction Model

The model is in `assets/model.js`. Key areas:

1. **Weights** - Adjust relative importance of factors
2. **Thresholds** - Tune temperature/snow/wind breakpoints
3. **Factors** - Add new factors (e.g., road treatment data)
4. **Confidence** - Improve uncertainty quantification

When changing the model:
- Test with historical weather data
- Document your reasoning
- Provide before/after accuracy metrics
- Consider edge cases

### Testing

We don't have automated tests yet (contributions welcome!). Manual testing checklist:

- [ ] Works without internet (shows cached data)
- [ ] Works without API keys (uses free providers)
- [ ] Responsive on mobile, tablet, desktop
- [ ] Accessible (keyboard navigation, screen readers)
- [ ] All pages load correctly
- [ ] Settings persist across sessions
- [ ] History tracks predictions
- [ ] Charts render correctly
- [ ] Graceful error handling

### Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit with clear messages (`git commit -m 'Add amazing feature'`)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request

PR requirements:
- Clear description of changes
- Screenshots for UI changes
- Test results if applicable
- Updated documentation

### Commit Messages

Use conventional commits format:

```
feat: add new weather provider
fix: correct wind chill calculation
docs: update API key instructions
style: improve mobile layout
refactor: simplify prediction logic
```

## Feature Requests

Before opening a feature request:

1. Check existing issues
2. Clearly describe the use case
3. Explain why it's valuable
4. Consider implementation complexity

Good example:
```
Title: Add historical accuracy tracking

Description:
As a school administrator, I want to see how accurate past predictions were
so I can calibrate my trust in the system.

Implementation ideas:
- Store actual school decisions alongside predictions
- Calculate accuracy metrics (precision, recall)
- Display in History page
- Use to auto-tune model weights
```

## Bug Reports

Include:

- Clear title describing the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser/device information
- Screenshots if applicable
- Error messages from console

Template:
```
**Description**
Brief summary of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Environment**
- Browser: Chrome 120
- OS: macOS 14
- Dashboard version: 1.0.0

**Console Errors**
```
Paste any console errors here
```

**Screenshots**
If applicable
```

## Code of Conduct

- Be respectful and constructive
- Welcome newcomers
- Focus on the best outcome for the project
- Assume good intentions

## Questions?

- Open a GitHub Discussion
- Check existing issues and PRs
- Read the Developer page in the app

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Snow Day Dashboard!** 🎉❄️
