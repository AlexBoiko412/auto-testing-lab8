import puppeteer from 'puppeteer';

export async function launchBrowser() {
    return puppeteer.launch({ headless: "new" });
}

export async function openPage(browser, url) {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });
    return page;
}