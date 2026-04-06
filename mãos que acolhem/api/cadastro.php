<?php
require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../cadastro.html');
    exit;
}

$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$senha = trim($_POST['senha'] ?? '');
$confirmacao = trim($_POST['confirmar-senha'] ?? '');

if (!$email || $senha === '' || $confirmacao === '') {
    header('Location: ../cadastro.html?erro=campos');
    exit;
}

if (strlen($senha) < 6) {
    header('Location: ../cadastro.html?erro=tamanho');
    exit;
}

if ($senha !== $confirmacao) {
    header('Location: ../cadastro.html?erro=senha');
    exit;
}

$stmt = $pdo->prepare('SELECT id FROM usuarios WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    header('Location: ../cadastro.html?erro=existe');
    exit;
}

$senhaHash = password_hash($senha, PASSWORD_DEFAULT);
$stmt = $pdo->prepare('INSERT INTO usuarios (email, senha) VALUES (?, ?)');
$stmt->execute([$email, $senhaHash]);

header('Location: ../login.html?cadastro=sucesso');
exit;
?>
