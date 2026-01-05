/**
 * Configuration File Template
 * 
 * Copy this file to config.js and add your API keys.
 * The dashboard works without any keys using free, no-auth APIs.
 * 
 * API keys are optional and only used as backup providers for enhanced reliability.
 */

window.CONFIG = {
    // Optional: Pirate Weather API key
    // Get free key at: https://pirateweather.net/
    // Free tier: 1000 calls/day
    pirateWeatherKey: '',
    
    // Optional: WeatherAPI.com key
    // Get free key at: https://www.weatherapi.com/
    // Free tier: 1,000,000 calls/month
    weatherApiKey: '',
    
    // Optional: Tomorrow.io API key
    // Get free key at: https://www.tomorrow.io/
    // Free tier: 500 calls/day
    tomorrowApiKey: '',
    
    // Optional: Twilio credentials for SMS notifications via Cloudflare Worker
    // See extras/worker-sms.js for implementation
    twilioAccountSid: '',
    twilioAuthToken: '',
    twilioFromNumber: '',
    
    // Optional: Your deployed Cloudflare Worker URL for SMS
    smsWorkerUrl: ''
};
