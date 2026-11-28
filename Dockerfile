# Official Playwright image - browsers and OS dependencies are pre-installed.
# The tag MUST match the @playwright/test version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ENV CI=true

# Runs UI + API tests. Override with e.g.:  docker run <image> npx playwright test --project=api
CMD ["npx", "playwright", "test"]
