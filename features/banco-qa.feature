# language: pt
@desafio


Funcionalidade: Depósito no Banco QA
  Como usuário do Testa aí QA
  Quero adicionar saldo na minha conta
  Para validar o módulo Banco QA pela tela e pela API

Cenário: Depósito com sucesso pela tela
    Dado que acesso a plataforma
    Quando faço login com o meu usuário do arquivo .env
    E abro o Banco QA
    E faço um depósito de "100" pela tela
    Então vejo a mensagem "Saldo adicionado com sucesso."

  Cenário: Depósito com sucesso pela API
    Dado que faço login pela API com o usuário do env
    Quando faço um depósito de 100 pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."