export class CatalogPage {
    constructor(page) {
        this.page = page;
    }

    getProducts() { return this.page.$$('.product_pod'); }
    getNextBtn() { return this.page.$('li.next a'); }
    getPrevBtn() { return this.page.$('li.previous a'); }
    getSidebar() { return this.page.$('.side_categories'); }

    getProductTitles() {
        return this.page.$$eval('.product_pod h3 a', els =>
            els.map(e => e.getAttribute('title').trim())
        );
    }

    getPrices() {
        return this.page.$$eval('.price_color', els =>
            els.map(e => e.textContent.trim())
        );
    }

    async clickFirstBook() {
        const href = await this.page.$eval('.product_pod h3 a', el => el.getAttribute('href'));
        return href.replace('../../../', '');
    }
}