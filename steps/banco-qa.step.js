import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { BancoQAPage } from '../pages/BancoQAPage.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';

// --- Cenário 1: Tela ---
When('abro o Banco QA', async ({ page }) => {
  const bancoQAPage = new BancoQAPage(page);
  await bancoQAPage.abrir();
});

When('faço um depósito de {string} pela tela', async ({ page }, valor) => {
  const bancoQAPage = new BancoQAPage(page);
  await bancoQAPage.depositar(valor);
});


// --- Cenário 2: API ---
Given('que faço login pela API com o usuário do env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  const resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  const corpo = await resposta.json();
  ctx.token = corpo.accessToken;
});


When('faço um depósito de {int} pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor, 'Depósito via API');
  ctx.corpo = await ctx.resposta.json();
});