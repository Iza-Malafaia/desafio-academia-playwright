export class BancoQAPage {
  constructor(page) {
    this.page = page;
    this.botaoAbrirBancoQA = page.getByTestId('module-btn-banking');
    this.campoValorDeposito = page.getByTestId('deposit-amount');
    this.botaoAdicionarSaldo = page.getByTestId('deposit-submit');
    this.mensagemSucesso = page.getByText('Saldo adicionado com sucesso.');
  }

  async abrir() {
    await this.botaoAbrirBancoQA.click();
  }

  async depositar(valor) {
    await this.campoValorDeposito.fill(String(valor));
    await this.botaoAdicionarSaldo.click();
  }
}