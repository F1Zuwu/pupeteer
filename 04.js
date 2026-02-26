import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/checkboxes', {
		waitUntil: 'domcontentloaded',
	});
	await page.setViewport({ width: 1080, height: 1024 });

	await page.waitForSelector('input[type="checkbox"]');
	const checkboxes = await page.$$('input[type="checkbox"]');
	if (checkboxes.length < 2) {
		throw new Error(`Expected at least 2 checkboxes, found ${checkboxes.length}`);
	}

	for (let i = 0; i < 2; i++) {
		const isChecked = await checkboxes[i].evaluate(el => el.checked);
		if (!isChecked) {
			await checkboxes[i].click();
		}
	}

	const states = await page.$$eval('input[type="checkbox"]', els => els.slice(0, 2).map(e => e.checked));
	if (!states.every(Boolean)) {
		throw new Error(`Expected both checkboxes checked, got [${states.join(', ')}]`);
	}

	console.log('Both checkboxes are checked:', states);
} finally {
	await browser.close();
}