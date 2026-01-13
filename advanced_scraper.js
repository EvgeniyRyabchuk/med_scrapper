// Enhanced Medical Data Scraper using Puppeteer
// This file provides advanced techniques for scraping medical data

const puppeteer = require('puppeteer');

/**
 * Advanced function to run the medical data scraper with anti-detection measures
 */
async function runAdvancedScraper() {
  console.log('Starting Advanced Medical Data Scraper...');

  // Launch the browser with extensive anti-detection options
  const browser = await puppeteer.launch({
    headless: false, // Changed to false for debugging - set to true for production
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--disable-ipc-flooding-protection',
      '--disable-background-networking',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-default-apps',
      '--disable-extensions',
      '--disable-plugins-discovery',
      '--disable-features=TranslateUI',
      '--enable-automation',
      '--password-store=basic',
      '--use-mock-keychain',
      '--lang=en-US,en,uk'
    ],
    defaultViewport: {
      width: 1366,
      height: 768,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      isLandscape: false
    }
  });

  try {
    const page = await browser.newPage();

    // Advanced stealth configuration
    await page.setJavaScriptEnabled(true);
    
    // Set a realistic user agent
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    // Extra headers to mimic a real browser
    await page.setExtraHTTPHeaders({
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
    });

    // Override properties to remove detection markers
    await page.evaluateOnNewDocument(() => {
      // Remove webdriver property
      delete Object.getPrototypeOf(navigator).webdriver;
      
      // Add realistic plugin array
      Object.defineProperty(navigator, 'plugins', {
        get: () => [
          { filename: 'internal-pdf-viewer', description: 'Portable Document Format' },
          { filename: 'internal-nacl-plugin', description: 'Native Client' }
        ],
      });
      
      // Add realistic languages
      Object.defineProperty(navigator, 'languages', {
        get: () => ['en-US', 'en', 'uk'],
      });
      
      // Add realistic platform
      Object.defineProperty(navigator, 'platform', {
        get: () => 'Win32',
      });
      
      // Mask WebGL
      const originalWebgl = WebGLRenderingContext.prototype.getParameter;
      WebGLRenderingContext.prototype.getParameter = function(parameter) {
        if (parameter === 37445) return 'Intel Inc.';
        if (parameter === 37446) return 'Intel Iris OpenGL Engine';
        return originalWebgl.call(this, parameter);
      };
    });

    console.log('Browser launched with stealth configuration!');

    // Add delay to simulate human behavior
    await new Promise(resolve => setTimeout(resolve, Math.random() * 3000 + 2000)); // Random delay 2-5 seconds
    
    // Try to navigate to the target URL
    console.log('Navigating to the medical academy site...');
    const response = await page.goto(
      "https://academy.nszu.gov.ua/",
      { 
        waitUntil: 'networkidle2',
        timeout: 30000 // 30 seconds timeout
      }
    );
    
    if (response.status() >= 400) {
      console.log(`Received HTTP ${response.status()} error`);
      return;
    }

    console.log('Successfully accessed the homepage');
    
    // Take initial screenshot
    await page.screenshot({ path: 'assets/images/homepage.png' });
    
    // Wait for page to fully load
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Try to navigate to the specific course page
    try {
      await page.goto(
        "https://academy.nszu.gov.ua/mod/scorm/player.php?a=229&currentorg=B0&scoid=690",
        { 
          waitUntil: 'networkidle2',
          timeout: 30000
        }
      );
      
      // Wait for content to load
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Take screenshot of the course page
      await page.screenshot({ path: 'assets/images/course_page.png' });
      
      const title = await page.title();
      console.log('Course page title:', title);
      
      // Extract any available content
      const content = await page.content();
      if (!content.includes('Attention Required') && !content.includes('Cloudflare')) {
        console.log('Successfully accessed the course content');
        
        // Example extraction logic - customize based on actual page structure
        const pageText = await page.evaluate(() => document.body.innerText.substring(0, 500));
        console.log('First 500 characters of page:', pageText);
      } else {
        console.log('Site is still protected by Cloudflare');
      }
    } catch (navError) {
      console.error('Navigation to course page failed:', navError.message);
      await page.screenshot({ path: 'assets/images/navigation_error.png' });
    }

  } catch (error) {
    console.error('Error during scraping:', error.message);
    
    // Take a screenshot even if there's an error to see what happened
    try {
      await page.screenshot({ path: 'assets/images/error_screenshot.png' });
      console.log('Error screenshot saved as assets/images/error_screenshot.png');
    } catch (screenshotError) {
      console.error('Could not save error screenshot:', screenshotError.message);
    }
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
}

/**
 * Function to run scraper with proxy support (for cases where direct access is blocked)
 */
async function runScraperWithProxy(proxyServer = null) {
  console.log('Starting Medical Data Scraper with Proxy Support...');
  
  const launchOptions = {
    headless: false, // Set to true for production
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage'
    ]
  };
  
  if (proxyServer) {
    launchOptions.args.push(`--proxy-server=${proxyServer}`);
  }
  
  const browser = await puppeteer.launch(launchOptions);

  try {
    const page = await browser.newPage();
    
    // Apply similar stealth techniques as above
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    await page.setViewport({ width: 1366, height: 768 });
    
    // Override webdriver property
    await page.evaluateOnNewDocument(() => {
      delete Object.getPrototypeOf(navigator).webdriver;
    });
    
    console.log('Attempting to access the medical academy site via proxy...');
    
    const response = await page.goto(
      "https://academy.nszu.gov.ua/",
      { 
        waitUntil: 'networkidle2',
        timeout: 30000
      }
    );
    
    if (response.status() < 400) {
      console.log('Successfully accessed the homepage via proxy');
      await page.screenshot({ path: 'assets/images/proxy_homepage.png' });
      
      // Navigate to the specific course page
      await page.goto(
        "https://academy.nszu.gov.ua/mod/scorm/player.php?a=229&currentorg=B0&scoid=690",
        { 
          waitUntil: 'networkidle2',
          timeout: 30000
        }
      );
      
      await page.screenshot({ path: 'assets/images/proxy_course_page.png' });
      const title = await page.title();
      console.log('Page title (via proxy):', title);
    } else {
      console.log('Failed to access the site even with proxy');
    }
    
  } catch (error) {
    console.error('Error during proxy scraping:', error.message);
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
}

/**
 * Main execution function
 */
async function main() {
  console.log('Select scraping method:');
  console.log('1. Advanced stealth mode');
  console.log('2. With proxy (provide proxy server)');
  console.log('3. Both methods sequentially');
  
  // For now, run the advanced scraper
  await runAdvancedScraper();
  
  // Uncomment below to also try with proxy (requires a valid proxy server)
  // await runScraperWithProxy('http://your-proxy-server:port');
}

// Run the scraper
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { runAdvancedScraper, runScraperWithProxy, main };