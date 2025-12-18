<?php
// Arquivo: cursos/backend/salvar-certificado.php
session_start();
require_once 'config.php';
global $conn;

header('Content-Type: application/json; charset=utf-8');

try {
    $userId = validateSession();
    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input || !isset($input['nota'])) {
        throw new Exception('Nota não informada');
    }

    $nota = (int)$input['nota'];
    
    // Gera código único baseado no ID e tempo
    $codigo = 'CERT-' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid($userId, true)), 0, 8));

    // Salvar com Prepared Statement
    $stmt = $conn->prepare("INSERT INTO certificados (user_id, codigo, nota) VALUES (?, ?, ?)");
    $stmt->bind_param("isi", $userId, $codigo, $nota);

    if ($stmt->execute()) {
        respondJSON([
            'success' => true,
            'message' => 'Certificado emitido',
            'certificado' => [
                'codigo' => $codigo,
                'nota' => $nota,
                'data_emissao' => date('d/m/Y')
            ]
        ]);
    } else {
        throw new Exception("Erro ao gerar certificado: " . $stmt->error);
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>