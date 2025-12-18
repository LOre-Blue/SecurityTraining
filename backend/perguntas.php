<?php
session_start();
require_once 'config.php';
global $conn;

header('Content-Type: application/json; charset=utf-8');

$modo = isset($_GET['modo']) ? $_GET['modo'] : ''; 
$modulo = isset($_GET['modulo']) ? $conn->real_escape_string($_GET['modulo']) : '';

// Verifica se a tabela tem a coluna nova 'tipo'
$temTipo = ($conn->query("SHOW COLUMNS FROM perguntas LIKE 'tipo'")->num_rows > 0);

if (!$temTipo) {
    // Fallback: Se o banco estiver desatualizado, retorna erro amigável pedindo para rodar o fix_db
    respondJSON(['error' => 'Banco de dados desatualizado. Execute /backend/fix_db.php'], 500);
}

$perguntas = [];

if ($modo === 'avaliacao') {
    // Busca perguntas de prova (misturadas de todos os módulos)
    $query = "SELECT id, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta, modulo 
              FROM perguntas WHERE tipo='prova' ORDER BY RAND() LIMIT 10";
} elseif (!empty($modulo)) {
    // Busca perguntas do quiz do módulo
    $query = "SELECT id, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta 
              FROM perguntas WHERE modulo = '$modulo' AND tipo = 'quiz' ORDER BY RAND() LIMIT 5";
} else {
    respondJSON(['error' => 'Parâmetros inválidos']);
}

$result = $conn->query($query);

if ($result) {
    while ($row = $result->fetch_assoc()) {
        // Garante UTF-8
        $row['pergunta'] = mb_convert_encoding($row['pergunta'], 'UTF-8', 'UTF-8');
        $perguntas[] = $row;
    }
    echo json_encode(['success' => true, 'perguntas' => $perguntas]);
} else {
    respondJSON(['error' => 'Erro SQL: ' . $conn->error], 500);
}

$conn->close();
?>