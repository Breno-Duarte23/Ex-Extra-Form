document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('cadastroForm');
    const nome = document.getElementById('nome');
    const cpf = document.getElementById('cpf');
    const login = document.getElementById('login');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const confirmaSenha = document.getElementById('confirmaSenha');
    const salario = document.getElementById('salario');
    const dependentes = document.getElementById('dependentes');
    const ir = document.getElementById('ir');

    const nomeFeedback = document.getElementById('nomeFeedback');
    const cpfFeedback = document.getElementById('cpfFeedback');
    const loginFeedback = document.getElementById('loginFeedback');
    const emailFeedback = document.getElementById('emailFeedback');
    const senhaFeedback = document.getElementById('senhaFeedback');
    const confirmaSenhaFeedback = document.getElementById('confirmaSenhaFeedback');
    const salarioFeedback = document.getElementById('salarioFeedback');
    const dependentesFeedback = document.getElementById('dependentesFeedback');
    const irFeedback = document.getElementById('irFeedback');

    document.querySelectorAll('.toggleSenha').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = btn.getAttribute('data-target');
            const target = document.getElementById(targetId);
            if (target.type === 'password') {
                target.type = 'text';
                btn.innerHTML = '&#128064;';
            } else {
                target.type = 'password';
                btn.innerHTML = '&#128065;';
            }
        });
    });

    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function validarNome() {
        if (nome.value.trim().length < 3) {
            nomeFeedback.textContent = "Mínimo de 3 caracteres.";
            nome.classList.add('is-invalid');
            nome.classList.remove('is-valid');
            return false;
        }
        nomeFeedback.textContent = "";
        nome.classList.remove('is-invalid');
        nome.classList.add('is-valid');
        return true;
    }

    function validarCPF() {
        const regex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
        if (!regex.test(cpf.value)) {
            cpfFeedback.textContent = "Formato inválido. Use 000.000.000-00";
            cpf.classList.add('is-invalid');
            cpf.classList.remove('is-valid');
            return false;
        }
        cpfFeedback.textContent = "";
        cpf.classList.remove('is-invalid');
        cpf.classList.add('is-valid');
        return true;
    }

    function validarLogin() {
        const regex = /^[A-Za-z0-9._-]{4,}$/;
        if (!regex.test(login.value)) {
            loginFeedback.textContent = "Mínimo 4 caracteres. Letras, números, ., _, -";
            login.classList.add('is-invalid');
            login.classList.remove('is-valid');
            return false;
        }
        loginFeedback.textContent = "";
        login.classList.remove('is-invalid');
        login.classList.add('is-valid');
        return true;
    }

    function validarEmail() {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!regex.test(email.value)) {
            emailFeedback.textContent = "E-mail inválido.";
            email.classList.add('is-invalid');
            email.classList.remove('is-valid');
            return false;
        }
        emailFeedback.textContent = "";
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
        return true;
    }

    function validarSenha() {
        const regex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
        if (!regex.test(senha.value)) {
            senhaFeedback.textContent = "Mínimo 8 caracteres, 1 letra e 1 dígito.";
            senha.classList.add('is-invalid');
            senha.classList.remove('is-valid');
            return false;
        }
        senhaFeedback.textContent = "";
        senha.classList.remove('is-invalid');
        senha.classList.add('is-valid');
        return true;
    }

    function validarConfirmaSenha() {
        if (confirmaSenha.value !== senha.value || confirmaSenha.value === "") {
            confirmaSenhaFeedback.textContent = "Senhas não conferem.";
            confirmaSenha.classList.add('is-invalid');
            confirmaSenha.classList.remove('is-valid');
            return false;
        }
        confirmaSenhaFeedback.textContent = "";
        confirmaSenha.classList.remove('is-invalid');
        confirmaSenha.classList.add('is-valid');
        return true;
    }

    function validarSalario() {
        if (salario.value === "" || parseFloat(salario.value) <= 0) {
            salarioFeedback.textContent = "Informe um valor maior que zero.";
            salario.classList.add('is-invalid');
            salario.classList.remove('is-valid');
            return false;
        }
        salarioFeedback.textContent = "";
        salario.classList.remove('is-invalid');
        salario.classList.add('is-valid');
        return true;
    }

    function validarDependentes() {
        if (dependentes.value === "" || parseInt(dependentes.value) < 0) {
            dependentesFeedback.textContent = "Valor deve ser zero ou maior.";
            dependentes.classList.add('is-invalid');
            dependentes.classList.remove('is-valid');
            return false;
        }
        dependentesFeedback.textContent = "";
        dependentes.classList.remove('is-invalid');
        dependentes.classList.add('is-valid');
        return true;
    }

    function calcularIR() {
        let salarioValor = Number(salario.value.replace(/\D/g, "")) / 100;
        let dependentesValor = parseInt(dependentes.value);
        let base = salarioValor - (200 * dependentesValor);
        if (isNaN(base) || base < 0) base = 0;
        let aliquota = 0;
        if (base <= 2000) {
            aliquota = 0;
        } else if (base <= 3000) {
            aliquota = 0.075;
        } else if (base <= 4500) {
            aliquota = 0.15;
        } else if (base <= 6000) {
            aliquota = 0.225;
        } else {
            aliquota = 0.275;
        }
        let irValor = base * aliquota;
        irValor = Math.round(irValor * 100) / 100;
        ir.value = irValor > 0 ? formatarMoeda(irValor) : formatarMoeda(0);
        irFeedback.textContent = "";
    }

    salario.addEventListener('blur', function () {
        let valor = salario.value.replace(/\D/g, "");
        if (valor) {
            valor = (parseInt(valor) / 100).toFixed(2);
            salario.value = formatarMoeda(Number(valor));
        } else {
            salario.value = "";
        }
        if (validarSalario() && validarDependentes()) {
            calcularIR();
        }
    });

    salario.addEventListener('input', function () {
        let valor = salario.value.replace(/\D/g, "");
        if (valor) {
            valor = (parseInt(valor) / 100).toFixed(2);
            salario.value = formatarMoeda(Number(valor));
        } else {
            salario.value = "";
        }
    });

    dependentes.addEventListener('blur', function () {
        if (validarDependentes() && validarSalario()) {
            calcularIR();
        }
    });

    nome.addEventListener('blur', validarNome);
    cpf.addEventListener('blur', validarCPF);
    login.addEventListener('blur', validarLogin);
    email.addEventListener('blur', validarEmail);
    senha.addEventListener('blur', validarSenha);
    confirmaSenha.addEventListener('blur', validarConfirmaSenha);

    if (!document.getElementById('limparBtn')) {
        const limparBtn = document.createElement('button');
        limparBtn.type = 'button';
        limparBtn.id = 'limparBtn';
        limparBtn.textContent = 'Limpar';
        limparBtn.style.marginTop = '10px';
        form.appendChild(limparBtn);

        limparBtn.addEventListener('click', function () {
            form.reset();
            document.querySelectorAll('.is-valid, .is-invalid').forEach(i => {
                i.classList.remove('is-valid');
                i.classList.remove('is-invalid');
            });
            document.querySelectorAll('.feedback').forEach(f => f.textContent = "");
            ir.value = formatarMoeda(0);
            salario.value = "";
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let campos = [
            { fn: validarNome, el: nome },
            { fn: validarCPF, el: cpf },
            { fn: validarLogin, el: login },
            { fn: validarEmail, el: email },
            { fn: validarSenha, el: senha },
            { fn: validarConfirmaSenha, el: confirmaSenha },
            { fn: validarSalario, el: salario },
            { fn: validarDependentes, el: dependentes }
        ];

        let primeiroInvalido = null;
        let valid = true;
        for (let campo of campos) {
            if (!campo.fn()) {
                if (!primeiroInvalido) primeiroInvalido = campo.el;
                valid = false;
            }
        }

        if (valid) {
            alert("Usuário cadastrado com sucesso");
            form.reset();
            document.querySelectorAll('.is-valid, .is-invalid').forEach(i => {
                i.classList.remove('is-valid');
                i.classList.remove('is-invalid');
            });
            document.querySelectorAll('.feedback').forEach(f => f.textContent = "");
            ir.value = formatarMoeda(0);
            salario.value = "";
        } else if (primeiroInvalido) {
            primeiroInvalido.focus();
        }
    });
});