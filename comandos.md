# Interações (Fazendo o Robô agir)
|Ação | Comando  | O que faz? |
| :--- | :--- | :--- |
|Navegar|await page.goto('/')| Abre a página (usando a baseURL). |
|Digitar|await locator.fill('texto')| Limpa o campo e escreve. | 
|Clicar|await locator.click()| Clica em botões, links ou ícones. |
|Check|await locator.check()| Marca um Checkbox ou Radio button. |
|Selecionar|await locator.selectOption('valor')| Escolhe uma opção num menu Select. |
|Pressionar|await page.keyboard.press('Enter')| Aperta uma tecla do teclado. |
|Hover|await locator.hover()| Passa o mouse por cima (sem clicar). |

# Localizadores (Achar os elementos)
Sempre tente usar os comandos getBy... antes de apelar para seletores CSS ou XPath.

```bash
page.getByRole('button', { name: 'Login' }): Acha o botão pelo texto dele.

page.getByPlaceholder('Senha'): Acha o campo pelo texto que fica dentro dele.

page.getByText('Usuário bloqueado'): Acha qualquer elemento que contenha esse texto.

page.locator('[data-test="username"]'): Acha pelo atributo de teste (O melhor para automação).
```

Validações (Os famosos expect)
O expect é o que diz se o teste passou ou falhou. Se a condição não for atendida, o Playwright para tudo e apita o erro.

```bash
Validações de Página e URL
await expect(page).toHaveURL(/.*checkout/); -> A URL contém a palavra "checkout"?

await expect(page).toHaveTitle('Swag Labs'); -> O título da aba está correto?
```

```bash
Validações de Elementos (Estado)
await expect(locator).toBeVisible(); -> O elemento apareceu na tela?

await expect(locator).toBeHidden(); -> O elemento sumiu (ex: após fechar um modal)?

await expect(locator).toBeEnabled(); -> O botão pode ser clicado (não está cinza/travado)?

await expect(locator).toBeChecked(); -> O checkbox está marcado?
```

```bash
Validações de Texto e Valores
await expect(locator).toHaveText('Produtos'); -> O texto é exatamente esse?

await expect(locator).toContainText('Erro'); -> O texto contém a palavra "Erro" em algum lugar?

await expect(locator).toHaveValue('standard_user'); -> O que foi digitado no campo de input é isso mesmo?

await expect(locator).toHaveCount(6); -> A lista tem exatamente 6 itens?
```

# O "Pulo do Gato" (Negação e Espera)
Como validar o contrário? Basta adicionar um .not antes do comando: await expect(locator).not.toBeVisible(); -> Garante que o elemento NÃO está na tela.

Como esperar por algo específico? O Playwright já espera os elementos aparecerem automaticamente por alguns segundos, mas às vezes você precisa de algo manual: await page.waitForTimeout(3000); -> EVITE ISSO. É a famosa "espera bruta" de 3 segundos. Só use se não tiver outro jeito. await page.waitForSelector('#sucesso'); -> Espera o elemento aparecer no código.