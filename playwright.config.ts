const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests', // Onde estão seus testes
  fullyParallel: true, // Rodar vários testes ao mesmo tempo (ganha tempo)
  timeout: 30000,      // Tempo máximo de cada teste (30 segundos)
  
  reporter: 'html',    // Gera o relatório bonitinho no final

  use: {
    // 1. URL BASE: Agora no teste você só usa await page.goto('/')
    baseURL: 'https://www.saucedemo.com',

    // 2. SCREENSHOT: Tira foto só quando o teste der erro (economiza espaço)
    screenshot: 'only-on-failure',

    // 3. VÍDEO: Grava o robô agindo se o teste falhar
    video: 'retain-on-failure',

    // 4. TRACE: É o "raio-x" do erro (recomendo deixar ligado)
    trace: 'on-first-retry',
  },

  /* Escolha em quais navegadores quer testar */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});