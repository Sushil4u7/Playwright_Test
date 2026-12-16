// This causes a declaration conflict because we are declaring test again in the same scope where we already imported test.
//
// TypeScript doesn't allow that.
//
// So we rename the imported one:
import {test as base} from '@playwright/test'
import {loginPage} from "../Pages/loginPage";
import {productListPage} from "../Pages/productListPage";
import {cartPage} from "../Pages/cartPage";

//type defines>myFixture describes the page objects available in your framework.
type myFixture =
    {


        //The colon : means "has the type of".
        //
        // Let's break it down.
        // 1. loginpage: loginPage
        // There are TWO different things:
        // - loginpage → A variable/property name that we choose.
        // - loginPage → The class name that defines its type
        //Property name  //class name

        loginpage: loginPage;
        prodductlistpage: productListPage;
        cartpage: cartPage;


    }
//1. base.extend<myFixture>
// - base → Original Playwright test.
// - .extend() → Used to add custom fixtures.
// - <myFixture> → Tells TypeScript which fixture names and types we are providing.

export const test = base.extend<myFixture>({
//2. loginpage:
// This is the fixture name.

    //3. async ({ page }, use) =>
    // This is the fixture function.
    //{ page }
    // - Playwright provides this page object.
    // - It represents the browser tab.
    // - We use it to interact with the web page.
    //use
    //
    // Think of use as a handover mechanism.
    //
    // It passes the object we create to the test that requests this fixture.


    loginpage: async ({page}, use) => {
        //- new → Creates an object.
        // - loginPage → Your Page Object Model class.
        // - page → Browser tab passed into the class constructor.

        //5. await use(new loginPage(page))
        // This is the actual handover.
        //
        // We create the LoginPage object and provide it to the test through use().

        await use(new loginPage(page));
    },
    prodductlistpage: async ({page}, use) => {
        await use(new productListPage(page))
;
    },
    cartpage: async ({page}, use) => {
        await use(new cartPage(page));
    }
// test demo
})
export {expect} from '@playwright/test'