<?php
// Arquivo: cursos/backend/setup.php
require_once 'config.php';
global $conn;

header('Content-Type: text/html; charset=utf-8');
echo "<h2>🔧 Setup: Inserindo Perguntas Reais</h2>";

// 1. Recriar tabela 'perguntas' para garantir a estrutura limpa
$conn->query("DROP TABLE IF EXISTS perguntas");

$sqlCreate = "CREATE TABLE perguntas (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";

if (!$conn->query($sqlCreate)) {
    die("<p style='color:red;'>❌ Erro ao criar tabela: " . $conn->error . "</p>");
}
echo "<p>✅ Tabela 'perguntas' recriada.</p>";

// 2. SQL das Perguntas Reais
// Usamos heredoc (<<<SQL) para colocar o bloco grande de texto sem problemas de aspas
$sqlInserts = <<<SQL

-- MÓDULO 1
INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo1', 'quiz', 'Qual é o pilar da segurança que garante que a informação só é acessível por quem tem autorização?', 'Integridade', 'Confidencialidade', 'Disponibilidade', 'Autenticidade', 'b'),
('modulo1', 'quiz', 'O que garante a integridade da informação?', 'Que ela não foi alterada indevidamente', 'Que ela está encriptada', 'Que o servidor está online', 'Que o backup foi feito', 'a'),
('modulo1', 'quiz', 'Qual destes NÃO é um dos pilares da segurança (CID)?', 'Confidencialidade', 'Integridade', 'Durabilidade', 'Disponibilidade', 'c'),
('modulo1', 'quiz', 'O que é um ataque de Força Bruta?', 'Quebrar hardware fisicamente', 'Tentativa e erro de várias senhas', 'Roubar cabos de rede', 'Desligar a energia', 'b'),
('modulo1', 'quiz', 'Qual a função principal de um antivírus?', 'Acelerar a internet', 'Detectar e remover malwares', 'Criar planilhas', 'Gerenciar e-mails', 'b'),
('modulo1', 'quiz', 'Um firewall serve para:', 'Resfriar o computador', 'Filtrar tráfego de rede', 'Aumentar memória RAM', 'Limpar o teclado', 'b'),
('modulo1', 'quiz', 'O que é autenticação de dois fatores (2FA)?', 'Ter duas senhas iguais', 'Usar senha + um segundo método de verificação', 'Login em dois computadores', 'Ter duas contas de e-mail', 'b'),
('modulo1', 'quiz', 'Manter o sistema operacional atualizado ajuda a:', 'Mudar a cor da tela', 'Corrigir falhas de segurança', 'Gastar mais bateria', 'Deixar a internet mais lenta', 'b'),
('modulo1', 'quiz', 'Qual a melhor prática para criar senhas?', 'Usar datas de aniversário', 'Sequências como 123456', 'Senhas longas com caracteres variados', 'Nome do cachorro', 'c'),
('modulo1', 'quiz', 'O cadeado no navegador (HTTPS) indica:', 'Que o site é divertido', 'Comunicação criptografada entre você e o site', 'Que o site não tem vírus', 'Que a internet é grátis', 'b');

INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo1', 'prova', 'Na tríade CID, a Disponibilidade refere-se a:', 'Manter dados secretos', 'Garantir acesso ao sistema quando necessário', 'Validar a identidade do usuário', 'Criptografar o disco', 'b'),
('modulo1', 'prova', 'Qual termo descreve a garantia de que uma ação não pode ser negada posteriormente?', 'Não-repúdio', 'Confidencialidade', 'Phishing', 'Backup', 'a'),
('modulo1', 'prova', 'Ransomware é um tipo de malware que:', 'Rouba senhas de banco', 'Sequestra dados e cobra resgate', 'Mostra propagandas', 'Deixa o mouse lento', 'b'),
('modulo1', 'prova', 'O que é um "Zero-Day Exploit"?', 'Um software gratuito', 'Uma falha recém-descoberta sem correção disponível', 'Um dia sem internet', 'Um antivírus novo', 'b'),
('modulo1', 'prova', 'A engenharia social foca em explorar:', 'Falhas no firewall', 'Erros no código', 'A confiança humana', 'Falhas de hardware', 'c'),
('modulo1', 'prova', 'VPN (Virtual Private Network) é usada para:', 'Criar um túnel seguro de conexão', 'Acelerar downloads', 'Jogar online', 'Criar sites', 'a'),
('modulo1', 'prova', 'O conceito de "Menor Privilégio" significa:', 'Dar acesso total a todos', 'Dar apenas o acesso necessário para a função', 'Não dar acesso a ninguém', 'Dar acesso apenas aos chefes', 'b'),
('modulo1', 'prova', 'Spyware é um software que:', 'Espiona e coleta dados do usuário', 'Protege contra vírus', 'Acelera o PC', 'Limpa arquivos inúteis', 'a'),
('modulo1', 'prova', 'Qual a diferença entre HTTP e HTTPS?', 'Nenhuma', 'HTTPS é mais lento', 'HTTPS possui camada de segurança SSL/TLS', 'HTTP é para vídeos', 'c'),
('modulo1', 'prova', 'O que é um "Keylogger"?', 'Um gerenciador de senhas', 'Um programa que registra as teclas digitadas', 'Um tipo de teclado', 'Um bloqueador de tela', 'b');

-- MÓDULO 2
INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo2', 'quiz', 'O que significa LGPD?', 'Lei Geral de Proteção de Dados', 'Lei Global de Proteção Digital', 'Lei de Garantia de Proteção de Dados', 'Lei Geral de Privacidade Digital', 'a'),
('modulo2', 'quiz', 'Qual destes é considerado um Dado Sensível?', 'Nome completo', 'Endereço de e-mail', 'Religião ou afiliação política', 'Número de telefone', 'c'),
('modulo2', 'quiz', 'Quem é o "Titular" na LGPD?', 'A empresa que coleta dados', 'A pessoa física a quem os dados se referem', 'O governo', 'O funcionário de TI', 'b'),
('modulo2', 'quiz', 'O que é o "Controlador" na LGPD?', 'Quem toma as decisões sobre o tratamento dos dados', 'Quem processa os dados', 'O dono dos dados', 'A autoridade nacional', 'a'),
('modulo2', 'quiz', 'O consentimento do titular deve ser:', 'Tácito e oculto', 'Livre, informado e inequívoco', 'Forçado', 'Automático', 'b'),
('modulo2', 'quiz', 'A LGPD protege dados de:', 'Apenas pessoas famosas', 'Pessoas jurídicas (empresas)', 'Pessoas naturais (físicas)', 'Animais', 'c'),
('modulo2', 'quiz', 'Qual a idade mínima para tratamento de dados de crianças sem consentimento dos pais?', 'Não pode sem consentimento', '12 anos', '16 anos', '18 anos', 'a'),
('modulo2', 'quiz', 'O que é ANPD?', 'Agência Nacional de Proteção de Dados', 'Associação Nacional de Privacidade', 'Autoridade Nacional de Proteção de Dados', 'Agência de Normas Digitais', 'c'),
('modulo2', 'quiz', 'Vazamento de dados pode gerar:', 'Apenas um aviso', 'Multas pesadas e danos à reputação', 'Promoção para a empresa', 'Nada', 'b'),
('modulo2', 'quiz', 'Um dado anonimizado é:', 'Um dado criptografado', 'Um dado que não permite identificar a pessoa', 'Um dado falso', 'Um dado público', 'b');

INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo2', 'prova', 'Qual o principal objetivo da LGPD?', 'Proibir o uso de dados', 'Proteger os direitos fundamentais de liberdade e privacidade', 'Aumentar a burocracia', 'Taxar empresas de tecnologia', 'b'),
('modulo2', 'prova', 'O "Operador" na LGPD é aquele que:', 'Decide o que fazer com os dados', 'Realiza o tratamento de dados em nome do controlador', 'Fiscaliza a empresa', 'É o dono dos dados', 'b'),
('modulo2', 'prova', 'O princípio da "Finalidade" diz que:', 'Dados podem ser usados para tudo', 'O tratamento deve ter propósitos legítimos e específicos', 'A finalidade não importa', 'Dados devem ser guardados para sempre', 'b'),
('modulo2', 'prova', 'O princípio da "Necessidade" dita que:', 'Deve-se coletar o máximo de dados possível', 'Deve-se coletar apenas o mínimo necessário', 'Dados não são necessários', 'Tudo é necessário', 'b'),
('modulo2', 'prova', 'O que é um DPO (Encarregado)?', 'Diretor de Produtos Online', 'Pessoa que atua como canal de comunicação entre controlador, titulares e ANPD', 'Desenvolvedor de Proteção', 'Departamento de Polícia Online', 'b'),
('modulo2', 'prova', 'Em caso de incidente de segurança relevante, a empresa deve:', 'Esconder o fato', 'Comunicar à ANPD e aos titulares', 'Apenas corrigir o erro', 'Culpar o estagiário', 'b'),
('modulo2', 'prova', 'Dados de saúde são classificados como:', 'Dados públicos', 'Dados pessoais comuns', 'Dados sensíveis', 'Dados irrelevantes', 'c'),
('modulo2', 'prova', 'A base legal "Legítimo Interesse" permite:', 'Qualquer uso de dados', 'Uso de dados sem consentimento em situações específicas e equilibradas', 'Venda de dados', 'Ignorar a lei', 'b'),
('modulo2', 'prova', 'O "Direito ao Esquecimento" (Eliminação) permite:', 'Apagar a internet', 'Solicitar a exclusão de dados desnecessários', 'Apagar dívidas', 'Esconder crimes', 'b'),
('modulo2', 'prova', 'A LGPD se aplica a empresas estrangeiras?', 'Não, só brasileiras', 'Sim, se coletarem dados de pessoas no Brasil', 'Apenas da Europa', 'Nenhuma das anteriores', 'b');

-- MÓDULO 3
INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo3', 'quiz', 'O que é Engenharia Social?', 'Curso de engenharia civil', 'Manipulação psicológica para obter informações', 'Técnica de construção', 'Rede social para engenheiros', 'b'),
('modulo3', 'quiz', 'O que é Phishing?', 'Pescaria esportiva', 'E-mail falso tentando roubar credenciais', 'Vírus de computador', 'Software de design', 'b'),
('modulo3', 'quiz', 'Um sinal comum de Phishing é:', 'Português impecável', 'Senso de urgência e ameaças', 'Remetente conhecido', 'Links oficiais', 'b'),
('modulo3', 'quiz', 'O que é Vishing?', 'Phishing por vídeo', 'Phishing por voz (chamada telefônica)', 'Visualização de dados', 'Vírus de imagem', 'b'),
('modulo3', 'quiz', 'Se você encontrar um pen drive no estacionamento, você deve:', 'Conectar no PC para ver de quem é', 'Entregar à equipe de segurança/TI', 'Formatar e usar', 'Jogar no lixo', 'b'),
('modulo3', 'quiz', 'Tailgating (carona) é:', 'Andar de carro', 'Seguir alguém autorizado para entrar em área restrita', 'Hackear wi-fi', 'Roubar senhas', 'b'),
('modulo3', 'quiz', 'Pretexting envolve:', 'Criar um cenário ou história inventada', 'Digitar textos rápido', 'Enviar SMS', 'Testar sistemas', 'a'),
('modulo3', 'quiz', 'O que fazer ao receber um e-mail suspeito do "CEO" pedindo transferência urgente?', 'Transferir imediatamente', 'Verificar o endereço de e-mail e confirmar por outro canal', 'Ignorar o chefe', 'Responder com seus dados bancários', 'b'),
('modulo3', 'quiz', 'Engenharia Social depende principalmente de:', 'Falhas de software', 'Falhas de hardware', 'Erro humano e confiança', 'Velocidade da internet', 'c'),
('modulo3', 'quiz', 'Shoulder Surfing é:', 'Surfar na internet', 'Olhar por cima do ombro para ver senhas', 'Esbarrar nas pessoas', 'Técnica de massagem', 'b');

INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo3', 'prova', 'Qual o principal vetor de ataque em Engenharia Social?', 'O ser humano', 'O servidor', 'O roteador', 'O firewall', 'a'),
('modulo3', 'prova', 'Smishing é um ataque via:', 'E-mail', 'SMS / Mensagem de texto', 'Redes sociais', 'Ligação telefônica', 'b'),
('modulo3', 'prova', 'Baiting (Isca) utiliza:', 'Promessa de algo gratuito ou curioso para infectar a vítima', 'Ameaças físicas', 'Chantagem', 'Sequestro', 'a'),
('modulo3', 'prova', 'Quid Pro Quo significa:', 'Algo por algo (troca de favores)', 'Ataque de força bruta', 'Roubo de identidade', 'Vírus', 'a'),
('modulo3', 'prova', 'A melhor defesa contra Engenharia Social é:', 'Antivírus caro', 'Treinamento e conscientização', 'Desligar a internet', 'Usar Linux', 'b'),
('modulo3', 'prova', 'Em um ataque de "Spear Phishing", o alvo é:', 'Aleatório e massivo', 'Específico e personalizado', 'Apenas servidores', 'Dispositivos móveis', 'b'),
('modulo3', 'prova', 'O golpe do "CEO Fraud" (BEC) visa:', 'Roubar dados de clientes', 'Enganar financeiro para fazer transferências', 'Derrubar o site', 'Instalar jogos', 'b'),
('modulo3', 'prova', 'Dumpster Diving (Mergulho no Lixo) busca:', 'Comida', 'Informações descartadas incorretamente no lixo físico', 'Peças de computador', 'Reciclagem', 'b'),
('modulo3', 'prova', 'Qual emoção é frequentemente explorada em ataques sociais?', 'Fome', 'Medo e Urgência', 'Sono', 'Tédio', 'b'),
('modulo3', 'prova', 'A verificação em duas etapas protege contra phishing porque:', 'O atacante não tem o código do segundo fator', 'O e-mail não chega', 'O site é bloqueado', 'O usuário não clica', 'a');

-- MÓDULO 4
INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo4', 'quiz', 'O que é um Plano de Contingência?', 'Plano de férias', 'Estratégia para lidar com eventos inesperados e desastres', 'Plano de marketing', 'Agenda de reuniões', 'b'),
('modulo4', 'quiz', 'O que significa BCP?', 'Business Continuity Plan (Plano de Continuidade)', 'Banco Central de Pagamentos', 'Backup Control Protocol', 'Basic Computer Protection', 'a'),
('modulo4', 'quiz', 'O que é Backup?', 'Copiar arquivos para segurança', 'Apagar arquivos', 'Baixar arquivos da internet', 'Formatar o PC', 'a'),
('modulo4', 'quiz', 'Qual a regra 3-2-1 de backup?', '3 cópias, 2 mídias diferentes, 1 fora do local', '3 dias, 2 horas, 1 minuto', '3 pessoas, 2 computadores, 1 senha', '3 arquivos, 2 pastas, 1 disco', 'a'),
('modulo4', 'quiz', 'Um desastre pode ser:', 'Apenas natural (enchente)', 'Apenas tecnológico (hacker)', 'Natural, tecnológico ou humano', 'Apenas financeiro', 'c'),
('modulo4', 'quiz', 'O objetivo da Recuperação de Desastres (DRP) é:', 'Evitar que o desastre ocorra', 'Restaurar sistemas e dados após o incidente', 'Prender os culpados', 'Comprar novos computadores', 'b'),
('modulo4', 'quiz', 'Testes de backup devem ser feitos:', 'Nunca', 'Apenas quando der erro', 'Periodicamente', 'Uma vez a cada 10 anos', 'c'),
('modulo4', 'quiz', 'Site "Frio" (Cold Site) é:', 'Local pronto para uso imediato', 'Local com estrutura básica, sem equipamentos prontos', 'Local com ar condicionado', 'Sala de servidores', 'b'),
('modulo4', 'quiz', 'Site "Quente" (Hot Site) é:', 'Local espelhado pronto para assumir a operação', 'Local sem computadores', 'Local pegando fogo', 'Escritório principal', 'a'),
('modulo4', 'quiz', 'A análise de impacto no negócio (BIA) serve para:', 'Identificar processos críticos e impactos de paradas', 'Ver quem trabalha mais', 'Calcular lucros', 'Fazer auditoria fiscal', 'a');

INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo4', 'prova', 'O que é RTO (Recovery Time Objective)?', 'Tempo máximo tolerável para recuperar o serviço', 'Tempo real de operação', 'Relatório Técnico Oficial', 'Rede de Transmissão Online', 'a'),
('modulo4', 'prova', 'O que é RPO (Recovery Point Objective)?', 'Recuperação de Pessoal', 'Máxima perda de dados aceitável (tempo do último backup)', 'Rede Privada Oficial', 'Registro de Ponto', 'b'),
('modulo4', 'prova', 'Qual a diferença entre Incidente e Desastre?', 'Incidente interrompe tudo, desastre não', 'Incidente afeta operação pontual, desastre para o negócio', 'São a mesma coisa', 'Desastre é só natural', 'b'),
('modulo4', 'prova', 'Um ataque de Ransomware deve ativar:', 'O plano de marketing', 'O plano de resposta a incidentes e recuperação', 'O plano de vendas', 'O alarme de incêndio', 'b'),
('modulo4', 'prova', 'Backup Incremental copia:', 'Tudo, sempre', 'Apenas o que mudou desde o último backup', 'Apenas arquivos de texto', 'Nada', 'b'),
('modulo4', 'prova', 'Backup Full (Completo) copia:', 'Todos os dados selecionados', 'Apenas o sistema operacional', 'Apenas o que mudou', 'Apenas e-mails', 'a'),
('modulo4', 'prova', 'A redundância de hardware serve para:', 'Gastar mais energia', 'Evitar ponto único de falha', 'Deixar o computador bonito', 'Ocupar espaço', 'b'),
('modulo4', 'prova', 'Qual a primeira fase da Gestão de Continuidade?', 'Recuperação', 'Resposta', 'Prevenção e Mitigação', 'Acionamento', 'c'),
('modulo4', 'prova', 'Quem deve ter acesso ao plano de contingência?', 'Apenas o CEO', 'Ninguém', 'As equipes responsáveis pela execução', 'Todos os clientes', 'c'),
('modulo4', 'prova', 'Call Tree (Árvore de Chamada) é usada para:', 'Plantar árvores', 'Organizar a comunicação em emergências', 'Ligar para clientes', 'Decorar o escritório', 'b');

-- MÓDULO 5
INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo5', 'quiz', 'Ao sair da sua mesa, você deve:', 'Deixar o PC desbloqueado', 'Bloquear a tela (Win+L)', 'Desligar o monitor apenas', 'Pedir para o colega cuidar', 'b'),
('modulo5', 'quiz', 'Senhas devem ser compartilhadas:', 'Com o chefe', 'Com a TI', 'Com ninguém', 'Com a família', 'c'),
('modulo5', 'quiz', 'Política de Mesa Limpa diz para:', 'Limpar com álcool', 'Não deixar documentos sensíveis expostos na mesa', 'Ter uma mesa vazia', 'Não comer na mesa', 'b'),
('modulo5', 'quiz', 'Documentos confidenciais impressos devem ser:', 'Jogados no lixo comum', 'Usados como rascunho', 'Triturados ou descartados em lixo seguro', 'Levados para casa', 'c'),
('modulo5', 'quiz', 'Uso de Wi-Fi público para trabalho é:', 'Recomendado', 'Seguro', 'Arriscado, deve-se usar VPN', 'Melhor que o do escritório', 'c'),
('modulo5', 'quiz', 'Se você suspeitar de um vírus, deve:', 'Reiniciar e não contar a ninguém', 'Informar imediatamente o suporte técnico', 'Tentar consertar sozinho', 'Esperar passar', 'b'),
('modulo5', 'quiz', 'Crachás de identificação devem ser:', 'Emprestados a visitantes', 'Usados visivelmente e não compartilhados', 'Guardados na bolsa', 'Deixados no carro', 'b'),
('modulo5', 'quiz', 'Instalar software pirata na empresa:', 'Economiza dinheiro', 'É permitido', 'É risco de segurança e crime', 'Melhora o desempenho', 'c'),
('modulo5', 'quiz', 'Informações da empresa em redes sociais:', 'Podem ser postadas livremente', 'Devem seguir a política de confidencialidade', 'Ajudam o marketing sempre', 'Não tem problema', 'b'),
('modulo5', 'quiz', 'O elo mais fraco da segurança costuma ser:', 'O Firewall', 'A Criptografia', 'O ser humano', 'O servidor', 'c');

INSERT INTO perguntas (modulo, tipo, pergunta, alternativa_a, alternativa_b, alternativa_c, alternativa_d, correta) VALUES
('modulo5', 'prova', 'A classificação da informação define:', 'O tamanho do arquivo', 'O nível de sigilo e proteção necessário', 'A cor da pasta', 'Quem criou o arquivo', 'b'),
('modulo5', 'prova', 'BYOD (Bring Your Own Device) exige:', 'Que a empresa compre tudo', 'Políticas de segurança para dispositivos pessoais', 'Proibição total de celulares', 'Wi-fi grátis', 'b'),
('modulo5', 'prova', 'Sombra de TI (Shadow IT) é:', 'Usar o PC no escuro', 'Uso de softwares/hardware não homologados pela TI', 'Um vírus invisível', 'Trabalho noturno', 'b'),
('modulo5', 'prova', 'Em home office, a segurança:', 'É responsabilidade apenas da empresa', 'É responsabilidade compartilhada', 'Não importa', 'É responsabilidade do provedor de internet', 'b'),
('modulo5', 'prova', 'Engenharia social por telefone pedindo senha:', 'Deve ser atendida', 'Jamais forneça senhas por telefone', 'Passe a senha e troque depois', 'Passe apenas metade da senha', 'b'),
('modulo5', 'prova', 'Atualizações automáticas devem estar:', 'Desativadas', 'Ativadas', 'Depende do dia', 'Só no celular', 'b'),
('modulo5', 'prova', 'Criptografia de disco (BitLocker) protege contra:', 'Roubo físico do notebook', 'Vírus', 'Phishing', 'Spam', 'a'),
('modulo5', 'prova', 'Ao enviar e-mail com dados sensíveis:', 'Não precisa fazer nada', 'Verifique o destinatário e considere criptografar', 'Coloque "Urgente" no assunto', 'Envie para todos', 'b'),
('modulo5', 'prova', 'Violação de política de segurança pode acarretar:', 'Apenas bronca', 'Sanções disciplinares e até demissão', 'Prêmio', 'Férias', 'b'),
('modulo5', 'prova', 'A cultura de segurança depende de:', 'Apenas do CISO', 'Tecnologia cara', 'Envolvimento de todos os colaboradores', 'Sorte', 'c');

SQL;

// 3. Executar Múltiplas Queries
if ($conn->multi_query($sqlInserts)) {
    do {
        // Consome os resultados para liberar o buffer
        if ($res = $conn->store_result()) { $res->free(); }
    } while ($conn->more_results() && $conn->next_result());
    
    echo "<p style='color:green; font-weight:bold;'>✅ Sucesso! 100 Perguntas REAIS inseridas no banco de dados.</p>";
    echo "<p>Agora os Quizzes e a Prova Final exibirão o conteúdo correto.</p>";
} else {
    echo "<p style='color:red;'>❌ Erro na inserção: " . $conn->error . "</p>";
}
?>