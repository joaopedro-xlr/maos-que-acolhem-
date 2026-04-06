<?php
session_start();

if (!isset($_SESSION['usuario_id'], $_SESSION['usuario_email'])) {
    header('Location: login.html');
    exit;
}

$usuario_email = htmlspecialchars($_SESSION['usuario_email'], ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/css/painel.css">
    <title>Painel do usuário | Mãos que acolhem</title>
</head>
<body class="painel-body">
    <header class="topo-painel">
        <h1>Bem-vindo(a), <span><?= $usuario_email ?></span></h1>
        <form action="api/logout.php" method="post">
            <button type="submit" class="btn-sair">Sair</button>
        </form>
    </header>

    <main class="painel">
        <section class="painel-info">
            <h2>Área do usuário</h2>
            <p>Escolha o que deseja acessar na plataforma.</p>
        </section>

        <section class="menu-painel">
            <a href="index.html" class="card"><h3>Página inicial</h3><p>Volte ao começo do site.</p></a>
            <a href="indexBlog.html" class="card"><h3>Blog</h3><p>Veja histórias, atividades e avisos.</p></a>
            <a href="saude.html" class="card"><h3>Dicas de saúde</h3><p>Conteúdos sobre bem-estar e rotina saudável.</p></a>
            <a href="contato.html" class="card"><h3>Contato</h3><p>Encontre canais de atendimento e parceiros.</p></a>
            <a href="comunicacao.html" class="card"><h3>Comunicação</h3><p>Converse em salas temáticas.</p></a>
        </section>
    </main>

    <footer class="rodape">
        <p>© 2025 Mãos que acolhem — todos os direitos reservados.</p>
    </footer>
</body>
</html>
