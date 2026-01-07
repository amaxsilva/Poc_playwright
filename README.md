# 🚀 Automação de Testes com Playwright - POC E2E

Este repositório contém uma **Prova de Conceito (POC)** de automação de testes ponta a ponta (E2E) utilizando **Playwright** no site **Swag Labs**.

## 📋 Pré-requisitos

Antes de começar, verifique se você tem instalado:

- **Node.js** (Versão 18 ou superior)
- **VS Code** ou outro editor de código de sua preferência

---

## 🛠️ 1. Instalação e Configuração

Para criar o projeto do zero, abra o terminal na sua pasta e execute:

```bash
# Inicia a configuração do Playwright
npm init playwright@latest
```

## Estrutura de pastas com POM

```bash
├── pages/                 # Mapeamento de páginas (seletores e ações)
│   ├── LoginPage.js
│   └── ProdutosPage.js
├── tests/                 # Arquivos de teste
│   └── login.spec.js
├── playwright.config.js   # Configurações gerais (timeout, navegadores, etc)
├── package.json          # Dependências do projeto
└── README.md             # Documentação
```

## ⌨️ Comandos Mais Usados

```bash
Comando	Descrição

npx playwright test	Roda todos os testes em modo headless
npx playwright test --ui	Abre a Interface Visual do Playwright
npx playwright test --debug	Executa em modo debug passo a passo
npx playwright show-report	Abre o relatório HTML após execução
npx playwright codegen [url]	Abre o gerador de código (grava ações)
npx playwright test --grep "@smoke"	Executa testes com tag específica
```

## 📘 Resumo de Comandos de Código
🔧 Interações Básicas

```bash
await page.goto('https://example.com');          // Navega para URL
await page.locator('#username').fill('user');    // Preenche campo
await page.locator('button[type="submit"]').click(); // Clica em elemento
await page.locator('.item').selectOption('value');  // Seleciona opção
```

## ✅ Verificações (Asserts)

```bash
await expect(page).toHaveURL(/.*checkout/);       // Verifica URL
await expect(page.locator('.success')).toBeVisible(); // Verifica visibilidade
await expect(page.locator('.total')).toHaveText('$100'); // Verifica texto
await expect(page.locator('.item')).toHaveCount(5); // Verifica quantidade
```

## 🔄 Ações Avançadas

```bash
await page.keyboard.press('Enter');              // Tecla Enter
await page.screenshot({ path: 'screenshot.png' }); // Tira screenshot
await page.waitForSelector('.loading', { state: 'hidden' }); // Aguarda elemento
```

## Veja os relatórios:

```bash
npx playwright show-report
```