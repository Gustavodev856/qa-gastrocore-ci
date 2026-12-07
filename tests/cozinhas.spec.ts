
import { test, expect } from '@playwright/test';

test.describe('Módulo Cozinhas & Filiais', () => {

  test('Deve acessar e apresentar os dados de Cozinhas & Filiais', async ({ page }) => {
    const email = process.env.E2E_USER;
    const password = process.env.E2E_PASSWORD;

    test.skip(
      !email || !password,
      'Credenciais não configuradas'
    );

    // Acessa o sistema
    await page.goto('/');

    // Realiza o login
    await page
      .getByPlaceholder('nome@empresa.com.br')
      .fill(email!);

    await page
      .locator('input[type="password"]')
      .fill(password!);

    await page
      .getByRole('button', {
        name: /Entrar no Sistema/i
      })
      .click();

    // Aguarda o painel executivo
    await expect(
      page.getByText('Painel Executivo & CMV')
    ).toBeVisible({ timeout: 15000 });

    // Acessa o módulo Cozinhas & Filiais
    await page
      .getByRole('button', {
        name: 'Cozinhas & Filiais'
      })
      .click();

    // Valida os elementos do módulo
    await expect(
      page.getByText('COZINHAS EM OPERAÇÃO')
    ).toBeVisible();

    await expect(
      page.getByText('CAPACIDADE DIÁRIA')
    ).toBeVisible();

    await expect(
      page.getByText('FATURAMENTO DIÁRIO ESTIMADO')
    ).toBeVisible();

    await expect(
      page.getByRole('button', {
        name: /Nova Unidade/i
      })
    ).toBeVisible();
  });

});
