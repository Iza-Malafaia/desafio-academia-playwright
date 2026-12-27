import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { UsuariosPage } from '../pages/UsuariosPage.js';

When('abro o Gerenciamento de Usuários', async ({ page }) => {
  const usuariosPage = new UsuariosPage(page);
  await usuariosPage.abrir();
});

When('busco por {string}', async ({ page }, texto) => {
  const usuariosPage = new UsuariosPage(page);
  await usuariosPage.buscar(texto);
});

Then('devo ver o usuário {string} na listagem', async ({ page }, nome) => {
  await expect(page.getByText(nome)).toBeVisible();
});