const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Cenários de Login @login', () => {
  let login; // Criamos a variável aqui fora para todos usarem

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await page.goto('/');
  });

  test('Login com sucesso', async () => {
    await login.realizarLogin('standard_user', 'secret_sauce');
    await expect(login.page).toHaveURL(/.*inventory/);
  });

  test('Login com usuário bloqueado', async () => {
    await login.realizarLogin('locked_out_user', 'secret_sauce');
    // Aqui você validaria a mensagem de erro que aparece na tela
    const erro = await login.obterMensagemDeErro();
    expect(erro).toContain('Sorry, this user has been locked out.');
  });

  test('Login com senha em branco', async () => {
    await login.realizarLogin('invalid_user', '');
    // Aqui você validaria a mensagem de erro que aparece na tela
    const erro = await login.obterMensagemDeErro();
    expect(erro).toContain('Password is required');
  });

  test('login com dados inválidos', async () => {
    await login.realizarLogin('invalid_user', 'invalid_pass');  
    // Aqui você validaria a mensagem de erro que aparece na tela
    const erro = await login.obterMensagemDeErro();
    expect(erro).toContain('Username and password do not match any user in this service');
  });
});