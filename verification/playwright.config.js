import { defineConfig, devices } from "@playwright/test";

// Ports réservés aux tests
const PORT_API = 3101;
const PORT_DASHBOARD = 5273;

export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT_DASHBOARD}`,
    screenshot: "on",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: `node ../api-pedagogique/server.mjs --port ${PORT_API}`,
      url: `http://127.0.0.1:${PORT_API}/api/health`,
      reuseExistingServer: false,
    },
    {
      command: `npm run dev -- --port ${PORT_DASHBOARD} --strictPort`,
      cwd: "../dashboard",
      env: { VITE_API_CIBLE: `http://127.0.0.1:${PORT_API}` },
      url: `http://localhost:${PORT_DASHBOARD}`,
      reuseExistingServer: false,
    },
  ],
});
