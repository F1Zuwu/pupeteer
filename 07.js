import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/dropdown', {
		waitUntil: 'domcontentloaded',
	});
	await page.setViewport({ width: 1080, height: 1024 });

	await page.waitForSelector('#dropdown');

	// Select “Option 2”.
	await page.select('#dropdown', '2');

	// Verify selected value.
	const selectedValue = await page.$eval('#dropdown', el => el.value);
	if (selectedValue !== '2') {
		throw new Error(`Expected selected value to be "2", got "${selectedValue}"`);
	}

	console.log('Selected value:', selectedValue);
} finally {
	await browser.close();
}