const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProdutosPage } = require('../pages/ProdutosPage');

test.describe('Jornada de Compra @carrinho', () => {
  let login;
  let produtos;

  // Esse bloco roda ANTES de cada teste que estiver aqui dentro
  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    produtos = new ProdutosPage(page);

    await page.goto('/');
    // Você usa o método que já criou na outra spec!
    await login.realizarLogin('standard_user', 'secret_sauce');
    
    // Garante que o login funcionou antes de tentar comprar
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('Deve adicionar a mochila e moletom ao carrinho e validar', async ({ page }) => {
    // Ações de adicionar
    await produtos.adicionarMochila();
    await produtos.adicionarFleece();
    
    // Vai para o carrinho (apenas uma vez)
    await produtos.irParaCarrinho();

    // Validações dinâmicas e limpas
    await produtos.validarProdutoNoCarrinho('Sauce Labs Backpack', '$29.99');
    await produtos.validarProdutoNoCarrinho('Sauce Labs Fleece Jacket', '$49.99');
});
});