<?php
// Arquivo: cursos/backend/perfil.php
require_once 'config.php';
global $conn;

// Garante que o navegador entenda que é JSON e aceita caracteres especiais
header('Content-Type: application/json; charset=utf-8');

try {
    // Tenta pegar ID da sessão ou da URL (para testes)
    $userId = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : (isset($_GET['id']) ? intval($_GET['id']) : null);

    if (!$userId) {
        respondJSON(['error' => 'Usuário não autenticado'], 401);
    }

    // Verifica dinamicamente se a coluna 'moedas' existe (compatibilidade com versões antigas do DB)
    $temMoedas = false;
    $checkCols = $conn->query("SHOW COLUMNS FROM users LIKE 'moedas'");
    if ($checkCols && $checkCols->num_rows > 0) {
        $temMoedas = true;
    }

    // Monta a query segura
    $campos = "id, nome, email, xp, pontuacao, nivel";
    if ($temMoedas) $campos .= ", moedas";

    $sql = "SELECT $campos FROM users WHERE id = ?";
    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        throw new Exception('Erro interno no banco de dados (prepare): ' . $conn->error);
    }

    $stmt->bind_param("i", $userId);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        respondJSON(['error' => 'Usuário não encontrado'], 404);
    }

    $user = $result->fetch_assoc();

    // Tipagem forçada para evitar erros no JavaScript
    $user['id'] = (int)$user['id'];
    $user['xp'] = (int)$user['xp'];
    $user['pontuacao'] = (int)$user['pontuacao'];
    $user['nivel'] = (int)$user['nivel'];
    $user['moedas'] = isset($user['moedas']) ? (int)$user['moedas'] : 0;

    // --- 1. BUSCA O PROGRESSO ---
    // CORREÇÃO: Inicializa como ARRAY [] para evitar o erro 500
    $user['progresso'] = []; 

    $checkProg = $conn->query("SHOW TABLES LIKE 'progresso'");
    if ($checkProg && $checkProg->num_rows > 0) {
        $stmtP = $conn->prepare("SELECT modulo, concluido, pontos FROM progresso WHERE user_id = ?");
        $stmtP->bind_param("i", $userId);
        $stmtP->execute();
        $resP = $stmtP->get_result();
        while ($row = $resP->fetch_assoc()) {
            $user['progresso'][$row['modulo']] = [
                'concluido' => (bool)$row['concluido'],
                'pontos' => (int)$row['pontos']
            ];
        }
    }

    // --- 2. BUSCA O CERTIFICADO ---
    $user['certificado'] = null;
    $user['certificado_aprovado'] = false;

    $checkCert = $conn->query("SHOW TABLES LIKE 'certificados'");
    if ($checkCert && $checkCert->num_rows > 0) {
        // Pega o certificado mais recente do usuário
        // DATE_FORMAT garante que a data venha no formato brasileiro
        $stmtC = $conn->prepare("SELECT codigo, nota, DATE_FORMAT(data_emissao, '%d/%m/%Y') as data_emissao FROM certificados WHERE user_id = ? ORDER BY id DESC LIMIT 1");
        $stmtC->bind_param("i", $userId);
        $stmtC->execute();
        $resC = $stmtC->get_result();
        
        if ($resC->num_rows > 0) {
            $cert = $resC->fetch_assoc();
            $user['certificado'] = $cert;
            $user['certificado_aprovado'] = true;
        }
    }

    respondJSON(['success' => true, 'user' => $user]);

} catch (Exception $e) {
    // Retorna erro formatado em JSON para não quebrar o frontend
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>