const puppeteer = require('puppeteer');
const handler = require('serve-handler');
const http = require('http');
const path = require('path');

const server = http.createServer((request, response) => {
    return handler(request, response, {
        public: path.resolve(__dirname, 'dist', 'web')
    });
});

server.listen(3000, async () => {
    console.log('Server started');
    const browser = await puppeteer.launch({headless: "new"});
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
    page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));

    await page.goto('http://localhost:3000', {waitUntil: 'networkidle2'});
    
    // Wait a little bit just to let it render or fail
    await new Promise(r => setTimeout(r, 5000));
    
    await browser.close();
    server.close();
    process.exit(0);
});
