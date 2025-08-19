# Playwright Starter

This project was generated with [Playwright CLI](https://playwright.dev/docs/intro#installing-playwright) version 1.50.

## build

super basic `node.js` app setup :

```shell
npm i
```

Optionally, you may want to install locally test browser : see [Install browsers](https://playwright.dev/docs/browsers#install-browsers)

> in a nutshell, run `npx playwright install`

## Development server/target app

The sample tests are base on app available in this [GitHub Repo](https://github.com/sergehas/angular-16-material-demos)

## end-to-end tests

You may need to run `npx playwright install` to install locally all browsers.

### Recording e2e test

#### Local development

> this app contain **only** tests. Recording or playing these tests requires the tested/target app to be started on its own

#### Recording a test

Adapt the `url` of the following command, according to where the app is accessible.

```shell
npx playwright codegen http://localhost:4200
```

> alternatively, run `npm run record http://localhost:4200`

Of course, adapt the `url` to correspond to where the app you want to test is running.

then, follow [Recording a test](https://playwright.dev/docs/codegen#recording-a-test) official doc.

Once you test is recorded, add teh source code to a new or existing to a TypeScript file in `e2e` folder (or subfolder)

### Running e2e tests

In this context, the app **must** be started. For local startup, see [Local development](#local-development)

To execute the end-to-end tests on all configured browsers, run

```shell
npx playwright test
```

> alternatively, run `npm run e2e`

The tests are run on teh browser(s) defined in `playwright.config.ts` configuration file (`projects` attribute)

then, to display the test report

```shell
npx playwright show-report
```

> alternatively, run `npm run report`

## Further help

To get more help on the Playwright CLI use `npx playwright help` or go check out the [Playwright CLI Overview](https://playwright.dev/docs/running-tests#command-line) page.

## links

- playwright documentation <https://playwright.dev/docs/intro>
