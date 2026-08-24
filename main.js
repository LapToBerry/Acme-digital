document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var email = document.getElementById('email').value.trim();
            var senha = document.getElementById('senha').value.trim();
            var emailError = document.getElementById('emailError');
            var senhaError = document.getElementById('senhaError');
            
            emailError.textContent = '';
            senhaError.textContent = '';
            
            if (!email) {
                emailError.textContent = 'E-mail e obrigatorio';
                showAlert('Campo obrigatorio', 'Por favor, preencha seu e-mail.', 'warning');
                return;
            }
            
            if (!senha) {
                senhaError.textContent = 'Senha e obrigatoria';
                showAlert('Campo obrigatorio', 'Por favor, preencha sua senha.', 'warning');
                return;
            }
            
            if (email.includes('<') || email.includes('>') || email.includes('script')) {
                showAlert('Entrada invalida', 'Caracteres suspeitos detectados.', 'error');
                return;
            }
            
            var formData = new FormData(this);
            
            fetch('process_login.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                if (data.success) {
                    showAlert('Sucesso!', data.message, 'success');
                    setTimeout(function() {
                        window.location.href = data.redirect;
                    }, 1500);
                } else {
                    showAlert('Erro', data.message, 'error');
                }
            })
            .catch(function(error) {
                showAlert('Erro', 'Ocorreu um erro ao processar a requisicao.', 'error');
            });
        });
    }
    
    var registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var nome = document.getElementById('nome').value.trim();
            var email = document.getElementById('email').value.trim();
            var senha = document.getElementById('senha').value.trim();
            var confirmar = document.getElementById('confirmar_senha').value.trim();
            
            var nomeError = document.getElementById('nomeError');
            var emailError = document.getElementById('emailError');
            var senhaError = document.getElementById('senhaError');
            var confirmarError = document.getElementById('confirmarError');
            
            nomeError.textContent = '';
            emailError.textContent = '';
            senhaError.textContent = '';
            confirmarError.textContent = '';
            
            if (!nome) {
                nomeError.textContent = 'Nome e obrigatorio';
                showAlert('Campo obrigatorio', 'Por favor, preencha seu nome.', 'warning');
                return;
            }
            
            if (!email) {
                emailError.textContent = 'E-mail e obrigatorio';
                showAlert('Campo obrigatorio', 'Por favor, preencha seu e-mail.', 'warning');
                return;
            }
            
            if (!senha) {
                senhaError.textContent = 'Senha e obrigatoria';
                showAlert('Campo obrigatorio', 'Por favor, preencha sua senha.', 'warning');
                return;
            }
            
            if (!confirmar) {
                confirmarError.textContent = 'Confirme sua senha';
                showAlert('Campo obrigatorio', 'Por favor, confirme sua senha.', 'warning');
                return;
            }
            
            if (senha !== confirmar) {
                confirmarError.textContent = 'Senhas nao coincidem';
                showAlert('Erro', 'As senhas nao coincidem.', 'error');
                return;
            }
            
            if (senha.length < 6) {
                senhaError.textContent = 'Minimo 6 caracteres';
                showAlert('Erro', 'A senha deve ter pelo menos 6 caracteres.', 'error');
                return;
            }
            
            var campos = [nome, email, senha];
            for (var i = 0; i < campos.length; i++) {
                if (campos[i].includes('<') || campos[i].includes('>') || campos[i].includes('script')) {
                    showAlert('Entrada invalida', 'Caracteres suspeitos detectados.', 'error');
                    return;
                }
            }
            
            var formData = new FormData(this);
            
            fetch('process_register.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                if (data.success) {
                    showAlert('Sucesso!', data.message, 'success');
                    setTimeout(function() {
                        window.location.href = data.redirect;
                    }, 1500);
                } else {
                    showAlert('Erro', data.message, 'error');
                }
            })
            .catch(function(error) {
                showAlert('Erro', 'Ocorreu um erro ao processar a requisicao.', 'error');
            });
        });
    }
});

function showAlert(title, message, type) {
    Swal.fire({
        title: title,
        text: message,
        icon: type,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        timer: type === 'success' ? 3000 : undefined
    });
}