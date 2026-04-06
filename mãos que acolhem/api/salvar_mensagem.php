<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/database.php';

$nome = trim($_POST['nome'] ?? '');
$mensagem = trim($_POST['mensagem'] ?? '');
$tema = trim($_POST['tema'] ?? '');

if ($nome === '' || $mensagem === '' || $tema === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Dados incompletos.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$stmt = $pdo->prepare('INSERT INTO mensagens (nome, mensagem, tema) VALUES (?, ?, ?)');
$success = $stmt->execute([$nome, $mensagem, $tema]);

echo json_encode(['success' => $success], JSON_UNESCAPED_UNICODE);
?>
