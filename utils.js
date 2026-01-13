// Utility script for Medical Data Scraper
// Creates necessary directories and runs the advanced scraper

const fs = require('fs');
const path = require('path');
const { runAdvancedScraper } = require('./advanced_scraper');

// Create necessary directories
function createDirectories() {
  const dirs = ['./assets/images', './logs'];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`Created directory: ${dir}`);
    }
  });
}

// Initialize the scraper
async function initializeScraper() {
  console.log('Initializing Medical Data Scraper...');
  
  // Create necessary directories
  createDirectories();
  
  // Run the advanced scraper
  console.log('Starting advanced scraper...');
  await runAdvancedScraper();
}

// Run initialization if this script is called directly
if (require.main === module) {
  initializeScraper()
    .catch(error => {
      console.error('Error initializing scraper:', error);
      process.exit(1);
    });
}

module.exports = { initializeScraper, createDirectories };