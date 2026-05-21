import { Selector } from 'testcafe';

const BASE_URL = 'http://books.toscrape.com';

fixture('Books Catalog - TestCafe')
    .page(`${BASE_URL}/catalogue/category/books/mystery_3/index.html`);

test('Page title contains Mystery', async t => {
    await t
        .expect(Selector('.page-header h1').innerText)
        .contains('Mystery');
});

test('Each product has a valid price', async t => {
    const prices = Selector('.price_color');
    const count = await prices.count;

    await t.expect(count).gt(0);

    for (let i = 0; i < count; i++) {
        const text = await prices.nth(i).innerText;
        await t.expect(text).match(/£\d+\.\d+/);
    }
});

test('Clicking a book opens its detail page', async t => {
    await t
        .click(Selector('.product_pod h3 a').nth(0))
        .expect(Selector('.product_main h1').exists)
        .ok()
        .expect(Selector('button[type="submit"]').exists)
        .ok();
});