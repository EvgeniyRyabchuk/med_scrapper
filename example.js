// Example implementation of a Puppeteer scraper
// This file demonstrates basic Puppeteer usage for web scraping

const puppeteer = require('puppeteer');

/**
 * Example function demonstrating Puppeteer capabilities
 */
async function runExample() {
  console.log('Running Puppeteer Example...');
  
  // Launch the browser with additional options to appear more like a real user
  const browser = await puppeteer.launch({
    headless: false, // Set to true for production
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage'
    ]
  });

  try {
    const page = await browser.newPage();
    
    // Set user agent to mimic a real browser
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
    
    // Set viewport
    await page.setViewport({ width: 1366, height: 768 });
    
    console.log('Navigating to example website...');
    
    // Navigate to a test page (using httpbin.org which is good for testing)
    await page.goto('https://httpbin.org/html', { waitUntil: 'networkidle2' });
    
    // Take a screenshot
    await page.screenshot({ path: 'assets/images/example_output.png' });
    
    // Extract some information from the page
    const title = await page.title();
    console.log('Page title:', title);
    
    // Get page content
    const content = await page.evaluate(() => document.body.innerText);
    console.log('Content length:', content.length, 'characters');
    
    console.log('Example completed successfully!');
    
  } catch (error) {
    console.error('Error during example:', error);
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
}

// Run the example
if (require.main === module) {
  runExample().catch(console.error);
}

module.exports = { runExample };