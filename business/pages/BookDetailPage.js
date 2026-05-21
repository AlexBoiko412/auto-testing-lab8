export class BookDetailPage {
    constructor(page) {
        this.page = page;
    }

    getTitle() { return this.page.$eval('.product_main h1', el => el.textContent.trim()); }
    getPrice() { return this.page.$eval('.price_color', el => el.textContent.trim()); }
    getRating() { return this.page.$eval('.star-rating', el => el.className); }
    getAddToCartBtn() { return this.page.$('button[type="submit"]'); }
    getDescription() { return this.page.$('#product_description ~ p'); }
}