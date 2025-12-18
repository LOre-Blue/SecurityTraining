<?php
header('Content-Type: application/json; charset=utf-8');

$results = [];

// 1. Teste de conexão básica
$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'security_training';

try {
    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
    
    if ($conn->connect_error) {
        $results['conexao'] = [
            'status' => 'erro',
            'detalhes' => 'Banco não encontrado. Execute backend/install.php primeiro',
            'erro' => $conn->connect_error
        ];
        $conn_server = new mysqli($db_host, $db_user, $db_pass);
        if (!$conn_server->connect_error) {
            $results['conexao']['servidor'] = 'MySQL está rodando';
            $conn_server->close();
        }
    } else {
        $results['conexao'] = [
            'status' => 'ok',
            'detalhes' => 'Conectado com sucesso ao banco: ' . $db_name,
            'charset' => $conn->get_charset()->charset
        ];

        // 2. Teste de tabelas
        $query = "SHOW TABLES";
        $result = $conn->query($query);
        $tables = [];
        
        if ($result) {
            while ($row = $result->fetch_row()) {
                $tables[] = $row[0];
            }
        }
        
        $results['tabelas'] = [
            'status' => count($tables) === 5 ? 'ok' : 'aviso',
            'encontradas' => $tables,
            'esperadas' => ['users', 'progresso', 'avaliacoes', 'certificados', 'perguntas'],
            'total' => count($tables)
        ];

        // 3. Teste de contagem de registros
        $results['registros'] = [];
        foreach ($tables as $table) {
            $countQuery = "SELECT COUNT(*) as total FROM $table";
            $countResult = $conn->query($countQuery);
            if ($countResult) {
                $row = $countResult->fetch_assoc();
                $results['registros'][$table] = $row['total'];
            }
        }

        $conn->close();
    }
} catch (Exception $e) {
    $results['conexao'] = [
        'status' => 'erro',
        'detalhes' => 'Exceção ao conectar',
        'erro' => $e->getMessage()
    ];
}

$response = [
    'timestamp' => date('Y-m-d H:i:s'),
    'ambiente' => PHP_OS_FAMILY,
    'versao_php' => phpversion(),
    'testes' => $results
];

echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
exit();
?>
