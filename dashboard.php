<?php
session_start();
if (!isset($_SESSION['usuario_id'])) {
    header('Location: index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - ACME Digital</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="dashboard-box">
            <h1>Bem-vindo, <?php echo htmlspecialchars($_SESSION['usuario_nome']); ?>!</h1>
            <p>Voce esta logado como: <?php echo htmlspecialchars($_SESSION['usuario_email']); ?></p>
            <br>
            <div style="display: flex; gap: 15px; justify-content: center;">
                <a href="logout.php" class="btn-primary" style="text-decoration: none; display: inline-block; text-align: center; width: auto; padding: 12px 30px;">Sair</a>
            </div>
        </div>
    </div>
</body>
</html>