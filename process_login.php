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

$email = $_POST['email'] ?? '';
$senha = $_POST['senha'] ?? '';

if (empty($email) || empty($senha)) {
    echo json_encode([
        'success' => false,
        'message' => 'Todos os campos sao obrigatorios!'
    ]);
    exit;
}

$email = sanitizar($email);
$senha = sanitizar($senha);

if (detectarSQLInjection($email) || detectarSQLInjection($senha)) {
    echo json_encode([
        'success' => false,
        'message' => 'Entrada invalida detectada!'
    ]);
    exit;
}

try {
    $pdo = new PDO('mysql:host=localhost;dbname=acme_digital;charset=utf8', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare('SELECT id, nome, email, senha FROM usuarios WHERE email = :email');
    $stmt->execute([':email' => $email]);
    $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($usuario && password_verify($senha, $usuario['senha'])) {
        $_SESSION['usuario_id'] = $usuario['id'];
        $_SESSION['usuario_nome'] = $usuario['nome'];
        $_SESSION['usuario_email'] = $usuario['email'];
        
        echo json_encode([
            'success' => true,
            'message' => 'Login realizado com sucesso!',
            'redirect' => 'dashboard.php'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Credenciais invalidas!'
        ]);
    }
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erro no servidor. Tente novamente.'
    ]);
}
?>