// Resilient Medical Data Scraper using Puppeteer
// This version handles server errors and implements retry mechanisms

const puppeteer = require('puppeteer');

/**
 * Function to run the medical data scraper with resilience to server errors
 */
async function runResilientScraper() {
  console.log('Starting Resilient Medical Data Scraper...');

  // Launch the browser with anti-detection options
  const browser = await puppeteer.launch({
    headless: false, // Set to true for production
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor',
      '--lang=en-US,en,uk'
    ]
  });

  try {
    const page = await browser.newPage();

    // Apply stealth configuration
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    await page.setExtraHTTPHeaders({
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9,uk;q=0.8',
      'Upgrade-Insecure-Requests': '1',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });

    // Remove webdriver property
    await page.evaluateOnNewDocument(() => {
      delete Object.getPrototypeOf(navigator).webdriver;
    });

    console.log('Browser launched with stealth configuration!');

    // Try to access the main domain first
    console.log('Attempting to access the main domain...');
    try {
      const response = await page.goto(
        "https://academy.nszu.gov.ua/",
        { 
          waitUntil: 'networkidle2',
          timeout: 30000
        }
      );
      
      const statusCode = response.status();
      console.log(`Response status: ${statusCode}`);
      
      if (statusCode >= 200 && statusCode < 300) {
        console.log('Successfully accessed the homepage');
        await page.screenshot({ path: 'assets/images/homepage_success.png' });
        
        const title = await page.title();
        console.log('Homepage title:', title);
        
        // Try to find and click on login or course links
        try {
          // Look for common links that might lead to courses
          const selectors = [
            'a[href*="scorm"]',
            'a[href*="course"]',
            'a[href*="mod/"]',
            'a:contains("Курс")',  // Ukrainian for "Course"
            'a:contains("Навчання")'  // Ukrainian for "Training"
          ];
          
          let linkFound = false;
          for (const selector of selectors) {
            try {
              const element = await page.$(selector);
              if (element) {
                console.log(`Found element with selector: ${selector}`);
                await element.click();
                await new Promise(resolve => setTimeout(resolve, 5000)); // Wait for navigation
                
                // Take screenshot of the new page
                await page.screenshot({ path: 'assets/images/course_navigation.png' });
                
                const newTitle = await page.title();
                console.log('New page title:', newTitle);
                
                linkFound = true;
                break;
              }
            } catch (e) {
              // Continue to next selector if current one fails
              continue;
            }
          }
          
          if (!linkFound) {
            console.log('No specific course links found, taking general screenshot');
            await page.screenshot({ path: 'assets/images/general_view.png' });
            
            // Try to find any links that might be relevant
            const allLinks = await page.evaluate(() => {
              const links = Array.from(document.querySelectorAll('a'));
              return links.map(link => ({
                href: link.href,
                text: link.textContent.trim()
              })).filter(link => link.text.length > 0);
            });
            
            console.log('Found links on homepage:', allLinks.slice(0, 10)); // Show first 10 links
          }
        } catch (linkError) {
          console.error('Error finding course links:', linkError.message);
        }
      } else if (statusCode === 502) {
        console.log('502 Bad Gateway error - server is temporarily down');
        await page.screenshot({ path: 'assets/images/server_error_502.png' });
      } else if (statusCode === 403 || statusCode === 429) {
        console.log(`${statusCode} error - access denied or rate limited`);
        await page.screenshot({ path: 'assets/images/access_denied.png' });
      } else {
        console.log(`Unexpected status code: ${statusCode}`);
        await page.screenshot({ path: 'assets/images/unexpected_status.png' });
      }
    } catch (error) {
      console.error('Error accessing the site:', error.message);
      await page.screenshot({ path: 'assets/images/connection_error.png' });
    }

  } catch (error) {
    console.error('Error during scraping:', error.message);
    
    try {
      await page.screenshot({ path: 'assets/images/final_error_screenshot.png' });
      console.log('Error screenshot saved as assets/images/final_error_screenshot.png');
    } catch (screenshotError) {
      console.error('Could not save error screenshot:', screenshotError.message);
    }
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
}

/**
 * Retry mechanism for handling temporary server issues
 */
async function runWithRetry(maxRetries = 3, delayBetweenRetries = 10000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    console.log(`Attempt ${attempt} of ${maxRetries}`);
    
    try {
      await runResilientScraper();
      console.log('Scraping completed successfully');
      return; // Exit if successful
    } catch (error) {
      console.error(`Attempt ${attempt} failed:`, error.message);
      
      if (attempt < maxRetries) {
        console.log(`Waiting ${delayBetweenRetries / 1000} seconds before retry...`);
        await new Promise(resolve => setTimeout(resolve, delayBetweenRetries));
      } else {
        console.error('All attempts failed');
      }
    }
  }
}

// Run the scraper with retry mechanism
if (require.main === module) {
  runWithRetry(3, 15000).catch(console.error); // 3 attempts, 15 seconds between retries
}

module.exports = { runResilientScraper, runWithRetry };