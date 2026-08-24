<?php
session_start();
header('Content-Type: application/json');

function sanitizar($input) {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

function detectarSQLInjection($input) {
    $padroes = [
        '/(\bSELECT\b.*\bFROM\b)/i',
        '/(\bINSERT\b.*\bINTO\b)/i',
        '/(\bUPDATE\b.*\bSET\b)/i',
        '/(\bDELETE\b.*\bFROM\b)/i',
        '/(\bDROP\b.*\bTABLE\b)/i',
        '/(\bUNION\b.*\bSELECT\b)/i',
        '/(\bOR\b.*\b=.*\b=)/i',
        '/\b(?:--|#|\/\*|\*\/)\b/'
    ];
    
    foreach ($padroes as $padrao) {
        if (preg_match($padrao, $input)) {
            return true;
        }
    }
    return false;
}

$nome = $_POST['nome'] ?? '';
$email = $_POST['email'] ?? '';
$senha = $_POST['senha'] ?? '';
$confirmar_senha = $_POST['confirmar_senha'] ?? '';

if (empty($nome) || empty($email) || empty($senha) || empty($confirmar_senha)) {
    echo json_encode([
        'success' => false,
        'message' => 'Todos os campos sao obrigatorios!'
    ]);
    exit;
}

if ($senha !== $confirmar_senha) {
    echo json_encode([
        'success' => false,
        'message' => 'As senhas nao coincidem!'
    ]);
    exit;
}

if (strlen($senha) < 6) {
    echo json_encode([
        'success' => false,
        'message' => 'A senha deve ter pelo menos 6 caracteres!'
    ]);
    exit;
}

$nome = sanitizar($nome);
$email = sanitizar($email);
$senha = sanitizar($senha);

if (detectarSQLInjection($nome) || detectarSQLInjection($email) || detectarSQLInjection($senha)) {
    echo json_encode([
        'success' => false,
        'message' => 'Entrada invalida detectada!'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'E-mail invalido!'
    ]);
    exit;
}

try {
    $pdo = new PDO('mysql:host=localhost;dbname=acme_digital;charset=utf8', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare('SELECT id FROM usuarios WHERE email = :email');
    $stmt->execute([':email' => $email]);
    if ($stmt->fetch()) {
        echo json_encode([
            'success' => false,
            'message' => 'Este e-mail ja esta cadastrado!'
        ]);
        exit;
    }
    
    $hash = password_hash($senha, PASSWORD_DEFAULT);
    
    $stmt = $pdo->prepare('INSERT INTO usuarios (nome, email, senha) VALUES (:nome, :email, :senha)');
    $stmt->execute([
        ':nome' => $nome,
        ':email' => $email,
        ':senha' => $hash
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Cadastro realizado com sucesso!',
        'redirect' => 'index.php'
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erro no servidor. Tente novamente.'
    ]);
}
?>