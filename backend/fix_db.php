<?php
// Arquivo: cursos/backend/fix_db.php
require_once 'config.php';
global $conn;

header('Content-Type: text/html; charset=utf-8');
echo "<h2>🛠️ Reparador de Banco de Dados Completo</h2>";

// Função auxiliar para criar tabelas
function checkTable($conn, $tableName, $createSql) {
    echo "<p>Verificando tabela <b>'$tableName'</b>... ";
    $check = $conn->query("SHOW TABLES LIKE '$tableName'");
    
    if ($check->num_rows == 0) {
        if ($conn->query($createSql)) {
            echo "<span style='color:green'>✅ Criada com sucesso!</span></p>";
        } else {
            echo "<span style='color:red'>❌ Erro ao criar: " . $conn->error . "</span></p>";
        }
    } else {
        echo "<span style='color:blue'>ℹ️ Já existe.</span></p>";
    }
}

// 1. Tabela USERS (Adiciona coluna moedas se faltar)
checkTable($conn, 'users', "
    CREATE TABLE users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        nome VARCHAR(120) NOT NULL,
        email VARCHAR(120) NOT NULL UNIQUE,
        senha VARCHAR(255) NOT NULL,
        xp INT DEFAULT 0,
        pontuacao INT DEFAULT 0,
        nivel INT DEFAULT 1,
        moedas INT DEFAULT 0,
        data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )
");

// Verifica coluna moedas separadamente
$res = $conn->query("SHOW COLUMNS FROM users LIKE 'moedas'");
if ($res && $res->num_rows == 0) {
    $conn->query("ALTER TABLE users ADD COLUMN moedas INT DEFAULT 0");
    echo "<p>➕ Coluna 'moedas' adicionada em 'users'.</p>";
}

// 2. Tabela PROGRESSO
checkTable($conn, 'progresso', "
    CREATE TABLE progresso (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        modulo VARCHAR(50) NOT NULL,
        concluido TINYINT(1) DEFAULT 0,
        pontos INT DEFAULT 0,
        data_conclusao DATETIME DEFAULT NULL,
        UNIQUE KEY unique_user_modulo (user_id, modulo),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
");

// 3. Tabela AVALIACOES
checkTable($conn, 'avaliacoes', "
    CREATE TABLE avaliacoes (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        nota INT NOT NULL,
        acertos INT DEFAULT 0,
        data_avaliacao DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
");

// 4. Tabela CERTIFICADOS (Essencial para o seu erro)
checkTable($conn, 'certificados', "
    CREATE TABLE certificados (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        codigo VARCHAR(32) NOT NULL UNIQUE,
        nota INT NOT NULL,
        data_emissao DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
");

// 5. Tabela PERGUNTAS (Verifica estrutura antiga)
$res = $conn->query("SHOW COLUMNS FROM perguntas LIKE 'tipo'");
if ($res && $res->num_rows == 0) {
    echo "<p>⚠️ Atualizando estrutura da tabela 'perguntas'...</p>";
    $conn->query("DROP TABLE IF EXISTS perguntas");
    include 'setup.php'; // Recria se o arquivo existir
} else {
    checkTable($conn, 'perguntas', "
        CREATE TABLE perguntas (
            id INT PRIMARY KEY AUTO_INCREMENT,
            modulo VARCHAR(50) NOT NULL,
            tipo ENUM('quiz', 'prova') NOT NULL DEFAULT 'quiz',
            pergunta TEXT NOT NULL,
            alternativa_a TEXT NOT NULL,
            alternativa_b TEXT NOT NULL,
            alternativa_c TEXT NOT NULL,
            alternativa_d TEXT NOT NULL,
            correta CHAR(1) NOT NULL,
            dificuldade VARCHAR(20) DEFAULT 'media'
        )
    ");
}

echo "<hr><p><b>✅ Banco de dados verificado. Tente acessar o Certificado novamente.</b></p>";
echo "<p><a href='../dashboard.html'>Voltar ao Dashboard</a></p>";
?>