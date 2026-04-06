# Mãos que acolhem

Projeto web com foco em acolhimento, comunicação e compartilhamento de informações para um ambiente de cuidado com pessoas idosas.

## Funcionalidades

- Página inicial com destaque para memórias, notícias e saúde
- Página institucional com missão, valores e equipe
- Blog com publicações armazenadas no navegador (`localStorage`)
- Área de saúde com dicas de rotina e bem-estar
- Cadastro e login de usuários
- Painel do usuário
- Espaço de comunicação por temas com persistência em banco de dados
- Página de contato e instituições parceiras

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- PHP
- MySQL

## Estrutura do projeto

```text
assets/
  css/
  img/
  js/
api/
config/
index.html
sobre.html
saude.html
historia.html
contato.html
indexBlog.html
post.html
login.html
cadastro.html
comunicacao.html
painel.php
database.sql
```

## Como executar localmente

1. Coloque a pasta do projeto em um servidor local com suporte a PHP, como XAMPP, WAMP ou Laragon.
2. Crie um banco de dados chamado `comunicacao_site`.
3. Importe o arquivo `database.sql`.
4. Ajuste as credenciais do banco em `config/database.php`, se necessário.
5. Acesse `index.html` pelo navegador.

## Observações

- O blog usa `localStorage`, então as publicações ficam salvas no navegador.
- O módulo de comunicação depende do banco MySQL para armazenar mensagens.
- O formulário de contato está configurado como demonstração local.
