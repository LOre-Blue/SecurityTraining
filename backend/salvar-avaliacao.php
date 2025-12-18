<?php
// Arquivo: cursos/backend/salvar-avaliacao.php
session_start();
require_once 'config.php';
global $conn;

header('Content-Type: application/json; charset=utf-8');

try {
    $userId = validateSession();
    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input || !isset($input['nota']) || !isset($input['acertos'])) {
        throw new Exception('Dados incompletos');
    }

    $nota = (int)$input['nota'];
    $acertos = (int)$input['acertos'];

    // Inserir Avaliação com Prepared Statement
    $stmt = $conn->prepare("INSERT INTO avaliacoes (user_id, nota, acertos) VALUES (?, ?, ?)");
    $stmt->bind_param("iii", $userId, $nota, $acertos);

    if (!$stmt->execute()) {
        throw new Exception("Erro ao salvar avaliação: " . $stmt->error);
    }

    // Se aprovado (>= 70), dar recompensas
    if ($nota >= 70) {
        $xpGain = 200;
        $pointsGain = $nota * 2;
        
        // Atualiza usuário
        $stmtUp = $conn->prepare("UPDATE users SET xp = xp + ?, pontuacao = pontuacao + ? WHERE id = ?");
        $stmtUp->bind_param("iii", $xpGain, $pointsGain, $userId);
        $stmtUp->execute();
    }

    respondJSON([
        'success' => true,
        'message' => 'Avaliação registrada',
        'aprovado' => $nota >= 70
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>