# language: pt
@extra

Funcionalidade: Gerenciamento de Usuários
  Como usuário do Testa aí QA
  Quero buscar usuários na listagem
  Para validar a tela de gerenciamento de usuários

  Cenário: Buscar usuário existente pelo nome
    Dado que acesso a plataforma
    Quando faço login com o meu usuário do arquivo .env
    E abro o Gerenciamento de Usuários
    E busco por "iza"
    Então devo ver o usuário "iza malafaia" na listagem