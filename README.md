# Desafio Técnico — Automação Banco QA (Playwright + Cucumber)

Este projeto faz parte do Desafio Técnico da **Academia de Testes 2026 (Accenture)**.  
Ele contém **testes automatizados** para o módulo **Banco QA** da plataforma **Testa aí QA** — ou seja, em vez de uma pessoa abrir o navegador e clicar manualmente para testar se o depósito funciona, o próprio código faz isso de forma rápida e automática.

O projeto testa duas coisas:
1. **Teste pela tela (UI):** o robô abre o navegador, faz login, entra no Banco QA, deposita `100` e verifica se aparece a mensagem `"Saldo adicionado com sucesso."`.
2. **Teste pela API (bastidores):** o robô envia os dados diretamente para o servidor (sem abrir o navegador), faz login, realiza um depósito de `100` e verifica se o servidor respondeu com status `201` (criado com sucesso) e a mensagem `"Saldo adicionado com sucesso."`.

---

## O que você precisa ter instalado antes de começar

Para rodar este projeto no seu computador, você precisa de duas ferramentas gratuitas:
* **Node.js** (versão 18 ou superior) — é o motor que executa o código JavaScript. [Baixar aqui](https://nodejs.org/)
* **Git** — usado para baixar o projeto do GitHub. [Baixar aqui](https://git-scm.com/)

*(Dica: você também vai precisar de um terminal — no Windows pode ser o Prompt de Comando ou PowerShell; no Linux/Mac, o próprio Terminal ou o terminal integrado do VS Code.)*

---

## Passo a passo para rodar o projeto

### 1. Baixe o projeto (clone o repositório)
No terminal, rode o comando abaixo para baixar os arquivos para o seu computador e entrar na pasta do projeto:

```bash
git clone https://github.com/Iza-Malafaia/desafio-academia-playwright.git
cd desafio-academia-playwright
```

### 2. Instale as dependências e o navegador do robô
Agora instale os pacotes necessários e o navegador (Chromium) que o Playwright usa para rodar os testes:

```bash
npm install
npx playwright install
```

### 3. Configure seu usuário de teste (arquivo `.env`)
Por segurança, **e-mail e senha nunca ficam escritos no código**. Eles ficam guardados em um arquivo local chamado `.env` (que não vai para o GitHub).

1. Na pasta do projeto, copie o arquivo `.env.example` e renomeie a cópia para **`.env`** (você pode fazer isso pelo terminal ou manualmente):
   * **No Linux/Mac:**
     ```bash
     cp .env.example .env
     ```
   * **No Windows (PowerShell):**
     ```powershell
     copy .env.example .env
     ```
2. Abra o arquivo `.env` em um editor de texto e preencha com um usuário **já cadastrado manualmente** no site Testa aí QA:
   ```env
   USUARIO_EMAIL=seu-email@exemplo.com
   USUARIO_SENHA=sua-senha-aqui
   ```

> **Importante:** Use uma conta criada pela aba *Cadastro* do site. Não crie o usuário pela automação, pois o site pode retornar erro de sessão expirada logo após o cadastro.

### 4. Execute os testes do desafio
Para rodar **apenas os 2 cenários do desafio** (identificados pela tag `@desafio`):

```bash
npm test -- --grep "@desafio"
```

*Se preferir rodar um cenário por vez:*
```bash
npm test -- --grep "Depósito com sucesso pela tela"
npm test -- --grep "Depósito com sucesso pela API"
```

*(Atenção: o site tem um limite de **8 logins seguidos** por pessoa. Se aparecer o aviso "Muitas tentativas de login" ou algum teste falhar sem motivo aparente, aguarde cerca de 1 minuto e rode novamente.)*

### 5. Veja o relatório visual dos resultados
Depois que os testes terminarem, abra o relatório em HTML no seu navegador para ver o resumo colorido (verde = passou, vermelho = falhou) com os detalhes de cada passo:

```bash
npm run report
```
*(Ou diretamente com: `npx playwright show-report`)*

---

## Como o projeto está organizado

* **`features/`** — Descreve os testes em português (formato Gherkin), de um jeito fácil de ler:
  * `banco-qa.feature`: cenários `@desafio` (depósito pela tela e pela API).
* **`pages/`** — Guarda as ações e os elementos de cada tela (padrão *Page Object*):
  * `BancoQAPage.js`: sabe onde clicar para abrir o Banco QA e preencher o valor do depósito.
* **`api/`** — Guarda as chamadas diretas ao servidor (sem abrir navegador):
  * `ContaApi.js`: contém o método `depositar` (`POST /api/banking/deposits`).
* **`steps/`** — Faz a ponte entre os t# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`
extos em português (`features/`) e o código (`pages/` e `api/`):
  * `banco-qa.steps.js`: execução dos passos do desafio Banco QA.
* **`support/`** — Configurações auxiliares (como o `ctx`, que guarda dados como token e resposta entre um passo e outro).

---

## Boas práticas adotadas
* Nenhum dado sensível (`.env`) ou pasta pesada (`node_modules`) é enviado para o GitHub.
* Locators resilientes e sem esperas fixas (`waitForTimeout`).
* Separação clara de responsabilidades: a página executa a ação (`BancoQAPage.js`) e os steps validam o resultado (`expect`).