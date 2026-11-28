# Playwright (JavaScript) Automation Framework

UI + API automation framework built with Playwright, Page Object Model, JSON data-driven tests,
Allure reporting, Docker and a Jenkins pipeline.

| | |
|---|---|
| UI application under test | https://adactinhotelapp.com (Build 2: `/HotelAppBuild2/`) |
| API under test | https://jsonplaceholder.typicode.com |
| Tests | 11 UI + 8 API = **19** (limit: 20) |

## Project structure
```
config/        environment settings (URLs, timeouts)
core/          reusable actions: login, logout, navigation, dialogs
data/          JSON test data (ui/, api/)
docs/          architecture diagram + documentation
fixtures/      uiTest.js / apiTest.js - hooks, logger, screenshot on failure, DI of page objects
global/        globalSetup / globalTeardown
pages/         Page Object Model classes
schemas/       JSON schemas for API response validation
tests/ui       UI specs
tests/api      API specs (data-driven)
utils/         logger, waits, screenshots, data reader, schema validator, API client
Dockerfile, Jenkinsfile
```
See `docs/ARCHITECTURE.md` for the architecture diagram.

## Setup
Prerequisites: Node.js 18+ (20/22 recommended), Git, and a **registered Adactin account**
(use *New User Register Here* on the site; the email-confirmation step may take a moment).
```bash
npm install
npx playwright install chromium        # first time only
```
Set your credentials (never commit them):
```powershell
# Windows PowerShell
$env:ADACTIN_USER="your_username"; $env:ADACTIN_PASS="your_password"
```
```bash
# macOS / Linux
export ADACTIN_USER=your_username ADACTIN_PASS=your_password
```
**Build 1 vs Build 2:** Build 1 has known defects (tests fail by design). The framework defaults to
Build 2. To use Build 1 set `BASE_URL=https://adactinhotelapp.com/` (keep the trailing slash).

## Run
```bash
npm test               # UI + API
npm run test:ui
npm run test:api
npm run test:headed    # watch the browser
```

## Reports
```bash
npm run report:html        # Playwright HTML report
npm run allure:generate    # needs Java 8+ installed
npm run allure:open
```
Reports contain: summary, pass/fail per test, execution time, execution logs, failure screenshots
(also video + trace on failure). API and UI results appear in the same report.
Screenshots are also saved to `screenshots/`, logs to `logs/test-run.log`.

## Docker
```bash
docker build -t playwright-framework .
docker run --name pw-run -e ADACTIN_USER -e ADACTIN_PASS playwright-framework
docker cp pw-run:/app/allure-results ./allure-results
docker cp pw-run:/app/playwright-report ./playwright-report
docker rm pw-run
```
> The Docker image tag in `Dockerfile` must match the `@playwright/test` version in `package.json`.

## Jenkins
1. Install plugins: *Pipeline*, *Git*, *Allure Jenkins Plugin*, *HTML Publisher*. Add an **Allure Commandline** under *Manage Jenkins > Tools*.
2. Add a **Username with password** credential with ID `adactin-credentials` (your Adactin login).
3. Jenkins needs Docker available (Docker Desktop or Docker Engine) and permission to run `docker`.
4. Create a **Pipeline** job -> *Pipeline script from SCM* -> your GitHub repo -> script path `Jenkinsfile`.
5. Triggers: GitHub push (webhook) and a nightly cron are defined in the `Jenkinsfile`; you can also click *Build Now*.
6. After the run: *Allure Report* and *Playwright HTML Report* links appear on the build page; screenshots and logs are archived as build artifacts.

## Configuration
Copy `.env.example` values into environment variables to change `BASE_URL`, `API_BASE_URL`, or `HEADED=true`.

## Adding a test
1. Page/locators: add or extend a class in `pages/`.
2. Data: add entries to `data/ui/*.json` or `data/api/posts.json` (API cases need no code change).
3. Spec: import `test`/`expect` from `fixtures/uiTest` or `fixtures/apiTest`.
