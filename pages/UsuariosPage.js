export class UsuariosPage {
  constructor(page) {
    this.page = page;
    this.botaoAbrirUsuarios = page.getByTestId('module-btn-usuarios'); // confira o nome completo no Inspector
    this.campoBusca = page.getByTestId('user-search-input'); // confira o nome completo no Inspector
  }

  async abrir() {
    await this.botaoAbrirUsuarios.click();
  }

  async buscar(texto) {
    await this.campoBusca.fill(texto);
  }
}