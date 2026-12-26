class ShopPage {
    constructor(page) {
        this.iphoneX = page.getByRole('heading', { name: 'iphone X' });
    }
}

module.exports = { ShopPage };
