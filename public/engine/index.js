
async function initializeLogin() {
    const email = document.getElementById('emailLogin').value.trim();
    const senha = document.getElementById('senhaLogin').value;

    if (email === "" || senha === "") {
        alert("Preencha o e-mail e a senha para entrar no F1 Fans Club.");
        return;
    }

    try {
        const response = await fetch('./engine/users.json');

        if (!response.ok) {
            throw new Error("Não foi possível carregar os usuários.");
        }

        const users = await response.json();

        const userValided = users.find(u =>
            u.email === email &&
            u.senha === senha
        );

        if (userValided) {
            localStorage.setItem("usuarioAtual", JSON.stringify(userValided));

            alert("Login realizado com sucesso! Bem-vindo ao F1 Fans Club.");

            setTimeout(() => {
                window.location.href = './dashboard.html';
            }, 1500);

        } else {
            alert("E-mail ou senha incorretos. Verifique seus dados e tente novamente.");
        }

    } catch (e) {
        console.error(e);
        alert("Erro ao realizar login. Tente novamente mais tarde.");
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
