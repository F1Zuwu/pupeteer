import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();
const page = await browser.newPage();

// 1 ----------------------------------

await page.goto('https://the-internet.herokuapp.com/abtest');
await page.setViewport({width: 1080, height: 1024});

const h3Handle = await page.locator('h3').waitHandle();
const h3Text = await h3Handle?.evaluate(el => el.textContent);

console.log('The h3 text is "%s".', h3Text);

// ----------------------------------

await browser.close();