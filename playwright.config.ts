// import { defineConfig } from '@playwright/test';
//
// export default defineConfig({
//   testDir: './tests',
//
//   fullyParallel: true,
// // Retries based on execution environment
// //   retries	Playwright configuration option that controls retry attempts.
// // process	Node.js global object that provides information about the running process.
// // env	Contains environment variables.
// // CI	Environment variable that identifies whether execution is happening in CI/CD.
// // ?	Means IF the condition is true.
// // 2	Number of retries if CI is true.
// // :	Means ELSE.
// // 1	Number of retries if CI is false.
//   retries: process.env.CI ? 2 : 1,
//   reporter: 'html',
//
//   use: {
//     baseURL: 'https://www.saucedemo.com/',
//     channel: 'chrome',
//     headless: true,
//     trace: 'on-first-retry',
//     screenshot: 'only-on-failure',
//   },
//
//   projects: [
//     {
//       name: 'chromium',
//       use: {
//         browserName: 'chromium',
//       },
//     },
//   ],
// });
//
//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
//


import { defineConfig } from '@playwright/test';

console.log('CI Environment:', process.env.CI);
console.log('Retry Count:', process.env.CI ? 2 : 1);

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  // Retries based on execution environment
  retries: process.env.CI ? 2 : 1,

  // Workers based on execution environment
  workers: process.env.CI ? 2 : 4,

  // Test reporters
  reporter: [
    ['list'],
    ['allure-playwright'],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com/',
    channel: 'chrome',
    headless: true,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Use installed Google Chrome
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
      },
    },
  ],
});
