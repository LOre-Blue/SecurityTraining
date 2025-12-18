<?php 
// Arquivo: cursos/backend/config.php

// 1. Configurações CRÍTICAS de erro para evitar HTML na saída (quebra o JSON)
ini_set('display_errors', 1); 
ini_set('display_startup_errors', 0);
error_reporting(E_ALL);

// 2. Cabeçalhos JSON e CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// 3. Iniciar sessão apenas se não estiver ativa
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// 4. Credenciais do Banco
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = ""; // Deixe vazio se estiver usando XAMPP padrão, ou coloque sua senha
$DB_NAME = "security_training";

// 5. Conexão com tratamento de exceção (try/catch)
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
    $conn->set_charset("utf8mb4");
    $conn->query("SET time_zone = '-3:00'");
} catch (Exception $e) {
    // Se der erro, retorna JSON em vez de HTML
    http_response_code(500);
    echo json_encode([
        "error" => "Erro de conexão com o banco de dados", 
        "detalhes" => $e->getMessage()
    ]);
    exit;
}

// 6. Funções Auxiliares
function respondJSON($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

function validateSession() {
    if (!isset($_SESSION['user_id'])) {
        respondJSON(['error' => 'Não autenticado'], 401);
    }
    return $_SESSION['user_id'];
}

