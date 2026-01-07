// IMPORTANTE: Precisa importar o expect para usar dentro da Page
const { expect } = require('@playwright/test');

class ProdutosPage {
  constructor(page) {
    this.page = page;
    this.botaoMochila = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.botaoFleece = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
    this.iconeCarrinho = page.locator('.shopping_cart_link');
  }

  // --- Adicione estes métodos que o teste está chamando ---
  async adicionarMochila() {
    await this.botaoMochila.click();
  }

  async adicionarFleece() {
    await this.botaoFleece.click();
  }

  async irParaCarrinho() {
    await this.iconeCarrinho.click();
  }

  async validarProdutoNoCarrinho(nome, preco) {
    // O filter isola o bloco correto do produto
    const item = this.page.locator('.cart_item').filter({ hasText: nome });
    
    await expect(item.locator('.inventory_item_name')).toHaveText(nome);
    await expect(item.locator('.inventory_item_price')).toHaveText(preco);
  }
}

module.exports = { ProdutosPage };