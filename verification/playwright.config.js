import { defineConfig, devices } from "@playwright/test";

// Ports réservés aux tests
const PORT_API = 3101;
const PORT_DASHBOARD = 5273;
const PORT_LANDING = 8180;
const PORT_CITOYEN = 8100;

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
    {
      command: `node api-pedagogique/server.mjs --static landing --port ${PORT_LANDING}`,
      cwd: "..",
      url: `http://127.0.0.1:${PORT_LANDING}`,
      reuseExistingServer: false,
    },
    {
      // variables_order=EGPCS : sans cette option, PHP ignore API_URL et garde celle du .env
      command: `php -d variables_order=EGPCS -S 127.0.0.1:${PORT_CITOYEN} -t public public/index.php`,
      cwd: "../citoyen",
      env: { API_URL: `http://127.0.0.1:${PORT_API}/api/` },
      url: `http://127.0.0.1:${PORT_CITOYEN}/signalements/nouveau`,
      reuseExistingServer: false,
    },
  ],
});
