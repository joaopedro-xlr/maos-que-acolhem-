<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/database.php';

$tema = trim($_GET['tema'] ?? '');
if ($tema === '') {
    echo json_encode([], JSON_UNESCAPED_UNICODE);
    exit;
}

$stmt = $pdo->prepare('SELECT id, nome, mensagem, tema, data_envio FROM mensagens WHERE tema = ? ORDER BY data_envio ASC LIMIT 1000');
$stmt->execute([$tema]);
$mensagens = $stmt->fetchAll();

echo json_encode($mensagens, JSON_UNESCAPED_UNICODE);
?>
