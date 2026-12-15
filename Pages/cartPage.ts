import{Page,Locator} from '@playwright/test';

export class cartPage
{
    page:Page ;
    productInfo: Locator;
    constructor(page: Page) {

        this.page=page;
        this.productInfo=page.locator('.inventory_item_name');

    }

}