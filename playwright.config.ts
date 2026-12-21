import {defineConfig,devices} from "@playwright/test";
const preview=process.env.PLAYWRIGHT_BASE_URL;
const executable=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
export default defineConfig({testDir:"./tests",use:{baseURL:preview??"http://127.0.0.1:3000",...devices["Desktop Chrome"],launchOptions:executable?{executablePath:executable}:{}},webServer:preview?undefined:{command:"npm run dev -- --hostname 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:true,timeout:120000}});
