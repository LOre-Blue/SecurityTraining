<?php
// Arquivo: cursos/backend/auth.php

// 1. Configuração e Conexão
require_once "config.php"; 

// Garante que a resposta seja JSON
header("Content-Type: application/json; charset=utf-8");

// 2. Receber dados (suporta tanto POST padrão quanto JSON raw)
$contentType = $_SERVER["CONTENT_TYPE"] ?? '';
if (strpos($contentType, 'application/json') !== false) {
    $input = json_decode(file_get_contents('php://input'), true);
    $email = $input['email'] ?? null;
    $senha = $input['password'] ?? null;
    $nome = $input['name'] ?? null;
    $novoNome = $input['newUserName'] ?? null;
    $isNewUserRaw = $input['isNewUser'] ?? false;
} else {
    $email = $_POST['email'] ?? null;
    $senha = $_POST['password'] ?? null;
    $nome = $_POST['name'] ?? null;
    $novoNome = $_POST['newUserName'] ?? null;
    $isNewUserRaw = $_POST['isNewUser'] ?? false;
}

// CORREÇÃO CRÍTICA: Interpretar corretamente "0", "false" ou string vazia
$isNewUser = ($isNewUserRaw === '1' || $isNewUserRaw === 'true' || $isNewUserRaw === true);

// 3. Validações Básicas
if (!$email || !$senha) {
    respondJSON(["error" => "Email e senha são obrigatórios"], 400);
}

// 4. Lógica de CADASTRO
if ($isNewUser) {
    if (!$novoNome) {
        respondJSON(["error" => "Digite o nome para o novo cadastro"], 400);
    }

    // Verificar se email já existe
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        respondJSON(["error" => "Este e-mail já está cadastrado"], 409);
    }

    // Criar usuário
    $senhaHash = password_hash($senha, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users(nome, email, senha) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $novoNome, $email, $senhaHash);
    
    if ($stmt->execute()) {
        $userId = $stmt->insert_id;
        $_SESSION['user_id'] = $userId;
        respondJSON([
            "success" => true,
            "message" => "Conta criada com sucesso!",
            "user" => ["id" => $userId, "nome" => $novoNome, "email" => $email]
        ]);
    } else {
        respondJSON(["error" => "Erro no banco de dados ao criar conta"], 500);
    }
}

// 5. Lógica de LOGIN
$stmt = $conn->prepare("SELECT id, nome, senha FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    respondJSON(["error" => "Usuário não encontrado"], 404);
}

$user = $result->fetch_assoc();

if (!password_verify($senha, $user["senha"])) {
    respondJSON(["error" => "Senha incorreta"], 401);
}

// Login Sucesso
$_SESSION['user_id'] = $user["id"];
respondJSON([
    "success" => true,
    "message" => "Login realizado",
    "user" => ["id" => $user["id"], "nome" => $user["nome"], "email" => $email]
]);
?>