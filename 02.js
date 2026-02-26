import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();

try {
	const page = await browser.newPage();

	await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
	await page.setViewport({width: 1080, height: 1024});

	// Click the “Add Element” button twice.
	const addButton = await page.waitForSelector('button[onclick="addElement()"]');
	const addButtonText = await addButton?.evaluate(el => el.textContent?.trim());
	if (addButtonText !== 'Add Element') {
		throw new Error(`Expected Add Element button text to be "Add Element", got "${addButtonText}"`);
	}

	await addButton.click();
	await addButton.click();

	// Verify that 2 “Delete” buttons appear.
	const deleteSelector = '.added-manually, .added-mannualy';
	await page.waitForSelector(deleteSelector);
	await page.waitForFunction(
		sel => document.querySelectorAll(sel).length === 2,
		{},
		deleteSelector,
	);

	let deleteButtons = await page.$$(deleteSelector);
	if (deleteButtons.length !== 2) {
		throw new Error(`Expected 2 Delete buttons, found ${deleteButtons.length}`);
	}

	// Remove one button.
	await deleteButtons[0].click();
	await page.waitForFunction(
		sel => document.querySelectorAll(sel).length === 1,
		{},
		deleteSelector,
	);

	deleteButtons = await page.$$(deleteSelector);
	console.log('Delete buttons remaining:', deleteButtons.length);
} finally {
	await browser.close();
}