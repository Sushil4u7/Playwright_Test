// import {test,expect} from "@playwright/test";
// import {loginPage} from '../Pages/loginPage';
// import {productListPage} from '../Pages/productListPage';
// import{cartPage} from '../Pages/cartPage';
//instead of above directly belwo line

import {test, expect} from '../fixture/pageObjectFixture'
import {productListPage} from "../Pages/productListPage";
import {TEST_DATA} from "../data/testData";

test('validateLogin', async ({page, loginpage, prodductlistpage, cartpage}) => {

    // const loginPage1 =new loginPage(page);
    await loginpage.openApplication();
    await loginpage.doLogin();

    expect(page).toHaveURL(TEST_DATA.url.inventory);
    await page.waitForTimeout(4000);

});

test('ValidateAddToCart', async ({page, loginpage, prodductlistpage, cartpage}) => {
    // const loginPage1 =new loginPage(page);
    await loginpage.openApplication();
    await loginpage.doLogin();

    expect(page).toHaveURL(TEST_DATA.url.inventory);
    await page.waitForTimeout(4000);

//const prouctListPage1=new productListPage(page);
    prodductlistpage.clickAddToCartButton();
    await expect(prodductlistpage.cartBadgeIcon).toHaveText("1");
    prodductlistpage.clickCartIcon();

//const cartpage=new cartPage(page);
    expect(cartpage.productInfo).toHaveText('Sauce Labs Backpack');


});
