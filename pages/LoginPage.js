class LoginPage {
  constructor(page) {
    this.page = page;
    // Aqui listamos os objetos da tela (os seletores)
    this.userInput = page.locator('[data-test="username"]');
    this.passInput = page.locator('[data-test="password"]');
    this.loginBtn = page.locator('[data-test="login-button"]');
    this.msg = page.locator('[data-test="error"]');
  }

  // Aqui criamos a "Ação" pronta
  async realizarLogin(user, password) {
    await this.userInput.fill(user);
    await this.passInput.fill(password);
    await this.loginBtn.click();
  }
  // Ação para obter a mensagem de erro
    async obterMensagemDeErro() {
    return await this.msg.textContent();
  }
}
module.exports = { LoginPage };