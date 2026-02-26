import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/disappearing_elements', {
		waitUntil: 'domcontentloaded',
	});
	await page.setViewport({ width: 1080, height: 1024 });

	await page.waitForSelector('#content ul li a');
	const count = await page.$$eval('#content ul li a', links => links.length);

	console.log('Navigation menu items:', count);
} finally {
	await browser.close();
}