# Framework Architecture

```mermaid
flowchart TB
  subgraph CI["CI/CD"]
    GH[GitHub repo] -->|push / nightly cron| JK[Jenkins declarative pipeline]
    JK -->|docker build| DK[Docker image<br/>mcr.microsoft.com/playwright]
    DK -->|npx playwright test| RUN
  end

  subgraph FW["Playwright Framework (JavaScript)"]
    RUN[playwright.config.js<br/>projects: ui-chromium + api]
    RUN --> GS[global/globalSetup + globalTeardown]
    RUN --> UI[tests/ui/*.spec.js<br/>11 UI tests]
    RUN --> API[tests/api/*.spec.js<br/>8 data-driven API tests]
    UI --> FX1[fixtures/uiTest.js<br/>log, auto screenshot-on-failure, page objects]
    API --> FX2[fixtures/apiTest.js<br/>log, ApiClient]
    FX1 --> POM[pages/ - Page Object Model<br/>BasePage, LoginPage, SearchHotelPage,<br/>SelectHotelPage, BookHotelPage,<br/>BookingConfirmationPage]
    FX1 --> CORE[core/commonActions.js<br/>login, logout, navigation, dialogs]
    FX2 --> AC[utils/apiClient.js<br/>APIRequestContext wrapper]
    POM --> UT
    CORE --> UT
    AC --> UT
    UT[utils/ - logger, waitUtils, screenshotUtils,<br/>dataReader, schemaValidator]
    DATA[(data/ui/*.json<br/>data/api/*.json<br/>schemas/*.json)] --> UI
    DATA --> API
  end

  UI --> SUT1[Web app: adactinhotelapp.com (Build 2)]
  API --> SUT2[REST API: jsonplaceholder.typicode.com]

  UI --> REP
  API --> REP
  REP[Reports<br/>Allure + Playwright HTML<br/>screenshots, logs, video, trace]
  REP --> JK
```

## Layers

| Layer | Folder | Responsibility |
|---|---|---|
| Test suites / cases | `tests/ui`, `tests/api` | What is verified. No selectors, no raw HTTP code. |
| Page Objects | `pages/` | One class per page: locators + actions. `BasePage` holds shared actions. |
| Core actions | `core/` | Reusable flows: login/logout, navigation, alerts/dialogs. |
| Utilities | `utils/` | Logger, explicit waits, screenshots, JSON reader, schema validation, API client. |
| Fixtures / hooks | `fixtures/`, `global/` | Setup/teardown, per-test logging, screenshot on failure, dependency injection. |
| Test data | `data/`, `schemas/` | JSON files that drive UI and API tests; JSON schemas for responses. |
| Config | `config/env.js`, `playwright.config.js` | URLs, timeouts, reporters, projects. |
| CI/CD | `Dockerfile`, `Jenkinsfile` | Containerised run, pipeline, report publishing. |

## Hooks used

| Hook | Where |
|---|---|
| `globalSetup` / `globalTeardown` | `global/` – clean results, write Allure environment info |
| `test.beforeEach` / `test.afterEach` | `tests/ui/login.spec.js`, `search.spec.js`, `booking.spec.js` |
| `test.beforeAll` / `test.afterAll` | `tests/api/posts.api.spec.js` |
| Auto fixture `lifecycle` | `fixtures/uiTest.js` – screenshot on failure after every UI test |
| `page` fixture | Playwright – opens/closes browser context per test |
