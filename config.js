// Configuration file for Medical Data Scraper
// Contains settings and options for the scraping process

module.exports = {
  // Browser settings
  browser: {
    headless: false, // Set to true for production, false for debugging
    slowMo: 100, // Slow down operations by 100ms to appear more human-like
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows'
    ],
    defaultViewport: {
      width: 1366,
      height: 768,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      isLandscape: false
    }
  },

  // Target URLs for scraping
  urls: {
    base: 'https://academy.nszu.gov.ua/',
    course: 'https://academy.nszu.gov.ua/mod/scorm/player.php?a=229&currentorg=B0&scoid=690'
  },

  // Headers to mimic a real browser
  headers: {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'Accept-Encoding': 'gzip, deflate, br',
    'Accept-Language': 'en-US,en;q=0.9,uk;q=0.8',
    'Cache-Control': 'max-age=0',
    'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120"',
    'Sec-Ch-Ua-Mobile': '?0',
    'Sec-Ch-Ua-Platform': '"Windows"',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  },

  // User agent strings for rotation
  userAgents: [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  ],

  // Delays and timeouts
  delays: {
    initialLoad: { min: 3000, max: 5000 }, // Initial page load delay
    navigation: { min: 2000, max: 4000 }, // Delay between navigations
    interaction: { min: 500, max: 1500 }, // Delay for interactions
    betweenActions: { min: 1000, max: 3000 } // Delay between actions
  },

  // Scraping options
  scraping: {
    maxRetries: 3,
    timeout: 30000, // 30 seconds
    waitForSelectorTimeout: 10000, // 10 seconds
    waitForNetworkIdle: true
  },

  // Output settings
  output: {
    screenshots: {
      enabled: true,
      directory: './assets/images',
      format: 'png'
    },
    logs: {
      level: 'info', // debug, info, warn, error
      file: './logs/scraper.log'
    }
  },

  // Proxy settings (if needed)
  proxy: {
    enabled: false,
    server: '', // e.g., 'http://proxy-server:port'
    username: '',
    password: ''
  },

  // Stealth settings
  stealth: {
    removeWebdriver: true,
    addPlugins: true,
    addLanguages: true,
    maskWebGL: true
  }
};