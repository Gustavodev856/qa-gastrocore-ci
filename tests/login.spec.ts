
import { test, expect } from '@playwright/test';

test.describe('Autenticação GastroCore', () => {

  test('Deve apresentar os campos de login', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByText('E-mail Corporativo')
    ).toBeVisible();

    await expect(
      page.getByText('Senha de Acesso')
    ).toBeVisible();

    await expect(
      page.getByRole('button', {
        name: /Entrar no Sistema/i
      })
    ).toBeVisible();
  });

  test('Deve autenticar e acessar o painel executivo', async ({ page }) => {
    const email = process.env.E2E_USER;
    const password = process.env.E2E_PASSWORD;

    test.skip(
      !email || !password,
      'Credenciais não configuradas'
    );

    await page.goto('/');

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

    // Confirma que o painel executivo foi carregado.
    await expect(
      page.getByText('Painel Executivo & CMV')
    ).toBeVisible({ timeout: 15000 });

    // Confirma a identificação da organização.
    await expect(
      page.getByText('Bondegusto Refeições Coletivas').first()
    ).toBeVisible();
  });

});
