<?php
// ========== LISTAR RANKING ==========

session_start();
require_once 'config.php';

global $conn;

$filter = isset($_GET['filter']) ? $_GET['filter'] : 'pontuacao';
$validFilters = ['pontuacao', 'xp', 'nivel'];

if (!in_array($filter, $validFilters)) {
    $filter = 'pontuacao';
}

$orderColumn = ($filter === 'xp') ? 'xp' : (($filter === 'nivel') ? 'nivel' : 'pontuacao');

// Buscar top 10 usuários
$query = "SELECT id, nome, email, xp, pontuacao, nivel 
          FROM users 
          ORDER BY $orderColumn DESC 
          LIMIT 10";

$result = $conn->query($query);

if ($result && $result->num_rows > 0) {
    $ranking = [];
    $position = 1;
    
    while ($row = $result->fetch_assoc()) {
        $row['posicao'] = $position++;
        $ranking[] = $row;
    }
    
    respondJSON(['success' => true, 'ranking' => $ranking]);
} else {
    respondJSON(['success' => true, 'ranking' => []]);
}

$conn->close();
?>
