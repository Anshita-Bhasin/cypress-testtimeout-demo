# Cypress testTimeout demo

A small project that shows how `testTimeout` works in Cypress 16.6.0.

`testTimeout` is one time limit for a full test. If the test crosses the limit, Cypress stops it, marks it as failed and moves to the next test.

## What is in this project

| File | What it does |
|---|---|
| `app/index.html` | A simple page with one order. The status always stays "Processing". This bug is there on purpose. |
| `cypress/e2e/with-limit.cy.ts` | The test waits for the status to become "Shipped". It has `testTimeout: 10000`, so it stops after 10 seconds. |
| `cypress/e2e/no-limit.cy.ts` | The same test without `testTimeout`. It never stops on its own. |

## How to run

You need Node.js and Google Chrome.

```bash
git clone https://github.com/Anshita-Bhasin/cypress-testtimeout-demo.git
cd cypress-testtimeout-demo
npm install
npm run with-limit
```

## What you will see

One test fails and one test passes. This is the expected result.

- `waits for the order to ship` fails after 10 seconds with this error: `The test was stopped because it ran longer than testTimeout (10000ms).`
- `still runs after the hung test` passes.

## See the problem without testTimeout

```bash
npm run no-limit
```

This run gets stuck because there is no limit. Press `Ctrl + C` to stop it.

For the same reason, do not run `npx cypress run` without a spec in this project. It runs both files and gets stuck on `no-limit.cy.ts`.

## Where you can set testTimeout

The value is in milliseconds. The default is `0`, which means no limit.

For all tests, in `cypress.config.ts`:

```ts
export default defineConfig({
  testTimeout: 60000,
})
```

For one suite:

```ts
describe('checkout', { testTimeout: 30000 }, () => {})
```

For one test:

```ts
it('places an order', { testTimeout: 90000 }, () => {})
```

If the suite and the test both have a value, the value on the test is used.

## Learn more

- [Cypress configuration docs](https://docs.cypress.io/app/references/configuration)
- [AB Automation Hub on YouTube](https://www.youtube.com/@ABAutomationHub)
