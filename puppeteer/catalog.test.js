import puppeteer from 'puppeteer';
import { BOOKS_URL, MYSTERY_URL } from '../core/config.js';
import { launchBrowser, openPage } from '../core/browser.js';
import { CatalogPage } from '../business/pages/CatalogPage.js';
import { BookDetailPage } from '../business/pages/BookDetailPage.js';



describe('Books Catalog — Puppeteer', () => {
    let browser, page, catalog;

    beforeAll(async () => {
        try {
            browser = await launchBrowser();
            page = await openPage(browser, MYSTERY_URL);
            catalog = new CatalogPage(page);
        } catch (error) {
            console.error(error, 'Error in beforeAll');
        }
    }, 30000);
    afterAll(async () => { await browser.close(); });

    test('Page title contains Mystery', async () => {
        expect(await page.title()).toContain('Mystery');
    });

    test('Each product has a valid price', async () => {
        const prices = await catalog.getPrices();
        expect(prices.length).toBeGreaterThan(0);
        prices.forEach(p => expect(p).toMatch(/£\d+\.\d+/));
    });

    test('Clicking a book opens its detail page', async () => {
        const href = await catalog.clickFirstBook();
        await page.goto(`${BOOKS_URL}/catalogue/${href}`, { waitUntil: 'networkidle2' });
        const detail = new BookDetailPage(page);
        expect(await detail.getAddToCartBtn()).not.toBeNull();
        expect(await detail.getTitle()).toBeTruthy();
    });
});