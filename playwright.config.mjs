import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

const systemChromium = process.env.CHROMIUM_PATH
  || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173/';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/browser.spec.mjs',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'] ],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
    launchOptions: {
      ...(systemChromium ? { executablePath: systemChromium } : {}),
      args: ['--no-sandbox']
    }
  },
  ...(process.env.BASE_URL ? {} : { webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1',
    url: 'http://127.0.0.1:4173/academy.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  } })
});
