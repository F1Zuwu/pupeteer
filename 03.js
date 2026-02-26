import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/broken_images', {
		waitUntil: 'networkidle0',
	});
	await page.setViewport({ width: 1080, height: 1024 });

	await page.waitForSelector('img');

	const { totalImages, brokenImages } = await page.evaluate(() => {
		const images = Array.from(document.querySelectorAll('img'));
		const broken = images.filter(img => !img.complete || img.naturalWidth === 0);
		return {
			totalImages: images.length,
			brokenImages: broken.length,
		};
	});

	console.log('Total images:', totalImages);
	console.log('Broken images:', brokenImages);
} finally {
	await browser.close();
}