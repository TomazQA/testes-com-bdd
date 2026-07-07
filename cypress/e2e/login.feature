#language: pt

Funcionalidade: Login no Hub de Leitura
Como um usuário do sistema
Quero realizar o login
Para acessar as funcionalidades da plataforma

Cenário: Login com credenciais válidas
Dado que eu estou na página de login
Quando eu informo um e-mail válido
E informo uma senha válida
E clico no botão Entrar
Então devo acessar a página inicial

Cenário: Login com credenciais inválidas
Dado que eu estou na página de login
Quando eu informo um e-mail válido
E informo uma senha inválida
E clico no botão Entrar
Então deve aparecer a mensagem "Email ou senha incorretos."