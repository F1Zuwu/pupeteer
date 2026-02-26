import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/context_menu', {
		waitUntil: 'domcontentloaded',
	});
	await page.setViewport({ width: 1080, height: 1024 });

	// Accept the alert that appears after right-click.
	page.on('dialog', async dialog => {
		console.log('Alert text:', dialog.message());
		await dialog.accept();
	});

	await page.waitForSelector('#hot-spot');
	await page.click('#hot-spot', { button: 'right' });

	// Give the dialog handler a moment to run.
	await new Promise(resolve => setTimeout(resolve, 250));
} finally {
	await browser.close();
}