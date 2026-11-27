

async function initializeLogin() {
    const email = document.getElementById('emailLogin').value.trim();
    const senha = document.getElementById('senhaLogin').value;

    if (email === "" || senha === "") {
        alert("Preencha o e-mail e a senha!");
        return;
    }

    try {
        const response = await fetch('./engine/users.json');
        const users = await response.json();

        const usuariosCadastrados = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

        const todosUsuarios = [...users, ...usuariosCadastrados];

        const usuarioEncontrado = todosUsuarios.find(u =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.senha === senha
        );

        if (usuarioEncontrado) {
            localStorage.setItem("usuarioAtual", JSON.stringify(usuarioEncontrado));

            alert("Login realizado com sucesso!");

            window.location.href = './dashboard.html';
        } else {
            alert("E-mail ou senha incorretos!");
        }

    } catch (e) {
        console.error(e);
        alert("Erro ao realizar login: " + e.message);
    }
}

async function storageUsersInfo() {
    const userLoged = JSON.parse(localStorage.getItem('usuarioAtual'));

    if (!userLoged) {
        alert("Você precisa entrar na sua conta primeiro.");
        window.location.href = './index.html';
        return;
    }

    if (userLoged.photoUrl != "") {
        document.getElementById("login-img").innerHTML = `
            <img src="${userLoged.photoUrl}" class="img-fluid rounded-start" alt="${userLoged.email}" width="100%">
        `;
    } else {
        document.getElementById("login-img").innerHTML = `
            <img src="./assets/logo_claro.png" class="img-fluid rounded-start" alt="F1 Fans Club" width="100%">
        `;
    }

    let coin = `
        <i class="bi bi-trophy-fill text-warning"></i>
    `;

    let money = `
        <i class="bi bi-cash-coin text-success"></i>
    `;

    let extrato = `
        <ol class="list-group list-group-numbered">
    `;

    document.getElementById("login-name").innerText = userLoged.name;
    document.getElementById("login-email").innerText = userLoged.email;
    document.getElementById("login-date").innerText = new Date().toLocaleDateString('pt-BR');

    for (let i = 0; i < userLoged.extrato.length; i++) {
        extrato += `
            <li class="list-group-item d-flex justify-content-between align-items-start">
                <div class="ms-2 me-auto">
                    <div class="fw-bold">
                        ${userLoged.extrato[i].valor < 0 ? money : coin}
                        ${userLoged.extrato[i].descricao}
                    </div>
                    [${userLoged.extrato[i].data}]
                </div>
                <span class="badge text-bg-primary rounded-pill">
                    ${userLoged.extrato[i].valor}
                </span>
            </li>
        `;
    }

    extrato += `</ol>`;

    let pontos = `
        <div class="badge text-bg-success text-wrap me-2" style="width: 10rem;">
            Pontos: ${userLoged.pontos}
        </div>
    `;

    let saldo = `
        <div class="badge text-bg-info text-wrap" style="width: 10rem;">
            Saldo: ${userLoged.saldo}
        </div>
    `;

    document.getElementById("login-extrato").innerHTML = extrato;
    document.getElementById("login-menu").innerHTML = extrato;
    document.getElementById("conta").innerHTML = pontos + saldo;
}

function cadastrarUsuario() {
    const nome = document.getElementById("novoNome").value.trim();
    const email = document.getElementById("novoEmail").value.trim();
    const senha = document.getElementById("novaSenha").value;

    if (nome === "" || email === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha.length < 6) {
        alert("A senha precisa ter pelo menos 6 caracteres!");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    if (usuarios.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert("Este e-mail já está cadastrado!");
        return;
    }

    const novoUsuario = {
        id: Date.now(),
        name: nome,
        email: email,
        photoUrl: "",
        senha: senha,
        saldo: 0,
        pontos: 0,
        extrato: []
    };

    usuarios.push(novoUsuario);

    localStorage.setItem("usuariosCadastrados", JSON.stringify(usuarios));

    alert("Conta criada com sucesso! Agora você já pode fazer login.");

    document.getElementById("novoNome").value = "";
    document.getElementById("novoEmail").value = "";
    document.getElementById("novaSenha").value = "";

    bootstrap.Modal.getOrCreateInstance(document.getElementById("cadastro")).hide();
}
