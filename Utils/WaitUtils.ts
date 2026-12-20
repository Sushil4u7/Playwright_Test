import {Locator} from "@playwright/test";
export class WaitUtils{



//beacus eneed to create again object so use static

    static  async WaitForVisible(locator: Locator)
    {

        //2. Why locator.waitFor()?
        // waitFor() is a built-in Playwright Locator method.
        //
        // It tells Playwright:
        //
        // "Wait until this particular element reaches the required state."
        await locator.waitFor({

            state: 'visible',
            timeout: 10000
        });
    }
}
//- locator.waitFor() → Start waiting for the element.
// - state: 'visible' → Wait until the element is visible.
// - timeout: 10000 → Stop waiting after a maximum of 10 seconds.
// - await → Don't continue until the wait completes.