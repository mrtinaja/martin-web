import {defineConfig,devices} from "@playwright/test";
const preview=process.env.PLAYWRIGHT_BASE_URL;
const executable=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : 1,
  reporter: [["list"], ["html", {open: "never"}], ["json", {outputFile: "test-results/results.json"}]],
  use: {
    baseURL: preview ?? "http://127.0.0.1:4173",
    ...devices["Desktop Chrome"],
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    launchOptions: { ...(executable ? {executablePath: executable} : {}), ...(process.env.CI ? {args:["--enable-unsafe-swiftshader"]} : {}) },
  },
  webServer: preview ? undefined : {
    command: "npm run preview",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
    timeout: 30000,
  },
});
