import {Page, Locator} from "@playwright/test";
import  {WaitUtils} from "../Utils/WaitUtils";
export class productListPage {
    page: Page;
    addToCartButton: Locator;
    cartBadgeIcon: Locator;
    cartIcon: Locator;

    constructor(page: Page) {

        this.page = page;

        this.addToCartButton = page.getByRole('button', {name: 'Add to cart'});
        this.cartBadgeIcon = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');

    }

    async clickAddToCartButton() {
//wait used
        await WaitUtils.WaitForVisible(
            this.addToCartButton.first()
        );

        await this.addToCartButton.first().click();

    }

    async clickCartIcon() {
        await this.cartIcon.click();
    }

}