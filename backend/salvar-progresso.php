<?php
// Arquivo: cursos/backend/salvar-progresso.php
session_start();
require_once 'config.php';
global $conn;

header('Content-Type: application/json; charset=utf-8');

try {
    $userId = validateSession(); // Usa função do config.php
    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input || !isset($input['modulo']) || !isset($input['pontos'])) {
        throw new Exception('Parâmetros inválidos');
    }

    $modulo = $input['modulo'];
    $pontosNovos = (int)$input['pontos'];
    $concluidoNovo = isset($input['concluido']) ? (int)$input['concluido'] : 1;
    $xpSugerido = isset($input['xp']) ? (int)$input['xp'] : 0;

    // 1. Verificar estado ATUAL
    $stmtCheck = $conn->prepare("SELECT concluido, pontos FROM progresso WHERE user_id = ? AND modulo = ?");
    $stmtCheck->bind_param("is", $userId, $modulo);
    $stmtCheck->execute();
    $resCheck = $stmtCheck->get_result();

    $jaConcluido = false;
    $pontosAntigos = 0;

    if ($resCheck->num_rows > 0) {
        $dados = $resCheck->fetch_assoc();
        $jaConcluido = (bool)$dados['concluido'];
        $pontosAntigos = (int)$dados['pontos'];
    }

    // 2. Calcular Delta (Diferença de pontos a adicionar)
    $deltaPontos = ($pontosNovos > $pontosAntigos) ? ($pontosNovos - $pontosAntigos) : 0;
    
    // Regra: XP só é ganho na primeira conclusão
    $deltaXP = ($concluidoNovo && !$jaConcluido) ? ($xpSugerido > 0 ? $xpSugerido : 100) : 0;

    // 3. Iniciar Transação (Tudo ou Nada)
    $conn->begin_transaction();

    try {
        // Atualiza Usuário (Se houver ganho)
        if ($deltaPontos > 0 || $deltaXP > 0) {
            $stmtUser = $conn->prepare("UPDATE users SET pontuacao = pontuacao + ?, xp = xp + ? WHERE id = ?");
            $stmtUser->bind_param("iii", $deltaPontos, $deltaXP, $userId);
            $stmtUser->execute();
        }

        // Atualiza/Insere Progresso (Mantém sempre a maior pontuação)
        $stmtProg = $conn->prepare("
            INSERT INTO progresso (user_id, modulo, concluido, pontos, data_conclusao) 
            VALUES (?, ?, ?, ?, NOW()) 
            ON DUPLICATE KEY UPDATE 
            concluido = 1, 
            pontos = GREATEST(pontos, ?), 
            data_conclusao = NOW()
        ");
        $stmtProg->bind_param("isiii", $userId, $modulo, $concluidoNovo, $pontosNovos, $pontosNovos);
        $stmtProg->execute();

        $conn->commit();

        respondJSON([
            'success' => true,
            'message' => 'Progresso salvo com sucesso',
            'xp_ganho' => $deltaXP,
            'pontos_adicionados' => $deltaPontos
        ]);

    } catch (Exception $e) {
        $conn->rollback();
        throw $e;
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>