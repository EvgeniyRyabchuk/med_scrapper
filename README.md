# Medical Data Scraper

A medical data scraping tool built with Puppeteer.js for extracting medical information from websites.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Running the basic scraper

```bash
npm start
```

### Running the example

```bash
npm run example
```

### Running the advanced scraper with anti-detection measures

```bash
npm run advanced
```

### Running the resilient scraper with retry mechanisms

```bash
npm run resilient
```

## Project Structure

- `index.js` - Main entry point for the scraper (with anti-detection measures)
- `example.js` - Example implementation showing basic Puppeteer usage
- `advanced_scraper.js` - Advanced scraper with comprehensive anti-detection measures
- `resilient_scraper.js` - Resilient scraper with retry mechanisms for handling server errors
- `config.js` - Configuration settings for the scraper
- `utils.js` - Utility functions
- `package.json` - Project metadata and dependencies

## Configuration

The scraper can be configured using the `config.js` file:

- `browser.headless`: Set to `true` to run without showing the browser, `false` to see it in action
- `browser.viewport`: Adjust the browser window size as needed
- `urls`: Define target URLs for scraping
- `headers`: Customize HTTP headers to mimic a real browser
- `delays`: Configure delays to appear more human-like
- `output`: Set output options for screenshots and logs

## Features

- **Anti-detection measures**: Implements various techniques to bypass bot detection systems like Cloudflare
- **Stealth mode**: Removes Puppeteer traces and mimics real browser behavior
- **Configurable delays**: Adds random delays to simulate human browsing patterns
- **Screenshot capture**: Automatically captures screenshots of visited pages and saves them to the `assets/images` folder
- **Proxy support**: Configurable proxy support for accessing geo-restricted content
- **Retry mechanism**: Automatic retry on failure

## Legal and Ethical Considerations

When scraping medical data, please ensure:

1. You comply with the website's robots.txt and terms of service
2. You respect rate limits to avoid overloading servers
3. You handle sensitive medical data appropriately and securely
4. You follow applicable privacy laws (like HIPAA, GDPR, etc.)
5. You use the scraped data responsibly and ethically

## Dependencies

- [Puppeteer](https://pptr.dev/): A Node.js library for controlling Chrome/Chromium