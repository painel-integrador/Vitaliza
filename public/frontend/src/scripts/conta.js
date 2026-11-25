async function criarConta(event) {
  event.preventDefault();

  const form = document.getElementById("formulario");
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  document.getElementById("btn-criar").disabled = true;

  if (dados.senha !== dados.confirmar) {
    const erroConta = document.getElementById("erro-conta");

    erroConta.innerHTML = `<strong>Erro: </strong>As senhas não são iguais.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  if (dados.senha.length < 6) {
    const erroConta = document.getElementById("erro-conta");

    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve ter pelo menos 6 caracteres.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  if (!/[A-Z]/.test(dados.senha)) {
    const erroConta = document.getElementById("erro-conta");

    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve conter pelo menos uma letra maiúscula.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  if (!/[0-9]/.test(dados.senha)) {
    const erroConta = document.getElementById("erro-conta");

    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve conter pelo menos um número.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  try {
    const response = await fetch("/api/auth/criar_conta/email_senha", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const dadosErro = await response.json();
      if (response.status === 409) {
        const erroConta = document.getElementById("erro-conta");

        erroConta.innerHTML = `<strong>Erro: </strong>Conta já existente,
            <a href="/conta/login" class="centro link">faça login</a>`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      throw new Error(
        dadosErro.erro || `Erro na requisição: ${response.status}`,
      );
    }

    // Se o backend respondeu com redirect (302), a propriedade .url conterá o destino final
    if (response.redirected) {
      window.location.href = response.url;
    }
  } catch (e) {
    console.error("Erro ao processar criação de conta:", e);
    document.getElementById("btn-criar").disabled = false;
  }
}

async function login(event) {
  event.preventDefault();

  const form = document.getElementById("formulario");
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  document.getElementById("btn-criar").disabled = true;

  try {
    const response = await fetch("/api/auth/login/email_senha", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const dadosErro = await response.json();
      const erroLogin = document.getElementById("erro-login");
      if (response.status === 401) {
        erroLogin.innerHTML = `<strong>Erro: </strong>Conta não existe ou senha inválida,
            <a href="/conta/criar-conta" class="centro link">crie sua conta</a>`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      if (response.status === 401) {
        erroLogin.innerHTML = `<strong>Erro: </strong>Email ou senha inválidos`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      throw new Error(
        dadosErro.erro || `Erro na requisição: ${response.status}`,
      );
    }

    // Se o backend respondeu com redirect (302), a propriedade .url conterá o destino final
    if (response.redirected) {
      window.location.href = response.url;
    }
  } catch (e) {
    console.error("Erro ao processar login:", e);
    document.getElementById("btn-criar").disabled = false;
  }
}

async function criarUsuario(event) {
  event.preventDefault();

  const dadosForm = new FormData(event.target);

  document.getElementById("btn-criar").disabled = true;

  const dados = {
    nome: dadosForm.get("nome").trim(),
    avatar: parseInt(dadosForm.get("avatar")), // 1 a 12
    idade: parseInt(dadosForm.get("idade")),
    altura: parseInt(dadosForm.get("altura")) * 100,
    peso: parseInt(dadosForm.get("peso")) * 1000,
  };

  try {
    const resposta = await fetch("/api/usuario/usuario", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}));
      document.getElementById("btn-criar").disabled = false;
      throw new Error(erro.message || `Erro ${resposta.status}`);
    }

    // redirecionando para onde o back respondeu
    if (resposta.redirected) {
      window.location.href = resposta.url;
    }
  } catch (err) {
    console.error(err);
    document.getElementById("btn-criar").disabled = false;
  }
}
