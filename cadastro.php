<?php
session_start();
if (isset($_SESSION['usuario_id'])) {
    header('Location: dashboard.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ACME Digital - Cadastro</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body>
    <div class="container">
        <div class="register-box">
            <div class="logo">
                <h1>ACME Digital</h1>
                <p>Crie sua conta</p>
            </div>
            
            <form id="registerForm" action="process_register.php" method="POST">
                <div class="form-group">
                    <label for="nome">Nome completo</label>
                    <input type="text" id="nome" name="nome" placeholder="Seu nome completo" required>
                    <small class="error-message" id="nomeError"></small>
                </div>
                
                <div class="form-group">
                    <label for="email">E-mail</label>
                    <input type="email" id="email" name="email" placeholder="seu@email.com" required>
                    <small class="error-message" id="emailError"></small>
                </div>
                
                <div class="form-group">
                    <label for="senha">Senha</label>
                    <input type="password" id="senha" name="senha" placeholder="Minimo 6 caracteres" required>
                    <small class="error-message" id="senhaError"></small>
                </div>
                
                <div class="form-group">
                    <label for="confirmar_senha">Confirmar senha</label>
                    <input type="password" id="confirmar_senha" name="confirmar_senha" placeholder="Confirme sua senha" required>
                    <small class="error-message" id="confirmarError"></small>
                </div>
                
                <button type="submit" id="btn-register" class="btn-primary">Cadastrar</button>
            </form>
            
            <div class="login-link">
                <p>Ja tem uma conta? <a href="index.php">Faça login</a></p>
            </div>
        </div>
    </div>
    
    <script src="main.js"></script>
</body>
</html>