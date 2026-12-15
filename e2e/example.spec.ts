import {test,expect} from '@playwright/test';

test('browser tab',async({page,context})=>
{
  await page.goto("https://opensource-demo.orangehrmlive.com/");

  const pagePromise=context.waitForEvent('page');
  await page.locator("//a[text()='OrangeHRM, Inc']").click();
  const newPage=await pagePromise;

  console.log(await newPage.title());
  //navigate t front
await page.bringToFront();
});