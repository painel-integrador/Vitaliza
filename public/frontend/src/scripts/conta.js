async function criarConta(event) {
  // evita recarregar a pagina quando envia o formulario
  event.preventDefault();

  // cria um objeto com os valores preenchidos:
  // { email, senha, confirmar }
  const form = document.getElementById("formulario");
  // transforma os campos preenchidos em dados para enviar
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  // desabilita o botao para nao criar uma conta varias vezes
  // sempre que der erro, habilita o botao denovo
  document.getElementById("btn-criar").disabled = true;

  // senha precisa ser igual a de confirmar, ex: senha = 123, confirmar = 123
  if (dados.senha !== dados.confirmar) {
    // procura o local onde a mensagem de erro sera mostrada
    const erroConta = document.getElementById("erro-conta");

    // coloca mensagem de erro na tela
    erroConta.innerHTML = `<strong>Erro: </strong>As senhas não são iguais.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  // senha precisa ter mais de 6 carecteres
  if (dados.senha.length < 6) {
    // avisa quando a senha nao tem o tamanho necessario
    const erroConta = document.getElementById("erro-conta");

    // coloca mensagem de erro na tela
    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve ter pelo menos 6 caracteres.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  // senha precisa de letra maiuscula, valida com ReGeX: [A-Z]
  if (!/[A-Z]/.test(dados.senha)) {
    // avisa quando falta uma letra maiuscula
    const erroConta = document.getElementById("erro-conta");

    // coloca mensagem de erro na tela
    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve conter pelo menos uma letra maiúscula.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  // a senha precisa ter numero, valida com ReGeX: [0-9]
  if (!/[0-9]/.test(dados.senha)) {
    // avisa quando falta um numero
    const erroConta = document.getElementById("erro-conta");

    // coloca mensagem de erro na tela
    erroConta.innerHTML = `<strong>Erro: </strong>A senha deve conter pelo menos um número.`;
    document.getElementById("btn-criar").disabled = false;
    return;
  }

  try {
    // envia o request para a api e salva a resposta em response
    const response = await fetch("/api/auth/criar_conta/email_senha", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // envia o objeto obtido pelo formulario
      // transforma em json formatado para o backend reconhecer
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      // le os detalhes do erro enviado pelo servidor
      const dadosErro = await response.json(); // mensagem de erro
      if (response.status === 409) {
        // mostra uma mensagem se a conta ja existir
        const erroConta = document.getElementById("erro-conta");

        // coloca mensagem de erro na tela
        erroConta.innerHTML = `<strong>Erro: </strong>Conta já existente,
            <a href="/conta/login" class="centro link">faça login</a>`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      // envia um erro caso deu algo errado na requisicao
      throw new Error(
        dadosErro.erro || `Erro na requisição: ${response.status}`,
      );
    }

    // Se o backend respondeu com redirect 302, a propriedade .url tem o destino final
    if (response.redirected) {
      // segue para a pagina indicada pelo servidor
      window.location.href = response.url;
    }
  } catch (e) {
    // pega qualquer outro erro que tenha ocorrido e coloca na tela
    erroConta.innerHTML = `<strong>Erro: </strong>ao processar criação de conta: ${e}`;
    document.getElementById("btn-criar").disabled = false; // habilita o botao
  }
}

// envia os dados para entrar na conta
async function login(event) {
  // impede que o envio recarregue a pagina
  event.preventDefault();

  // pega os valores preenchidos no formulario
  const form = document.getElementById("formulario");
  // prepara os valores do formulario para enviar
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  // evita varios envios enquanto a resposta nao chega
  document.getElementById("btn-criar").disabled = true;

  try {
    // envia email e senha para entrar na conta
    const response = await fetch("/api/auth/login/email_senha", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // envia o objeto obtido pelo formulario
      // transforma em json formatado para o backend reconhecer
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      // mostra uma mensagem se os dados nao forem aceitos
      const dadosErro = await response.json();
      const erroLogin = document.getElementById("erro-login");
      if (response.status === 401) {
        // mostra o link para criar uma conta se o acesso for negado
        erroLogin.innerHTML = `<strong>Erro: </strong>Conta não existe ou senha inválida,
            <a href="/conta/criar-conta" class="centro link">crie sua conta</a>`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      if (response.status === 401) {
        // mostra uma mensagem quando o email ou a senha estao errados
        erroLogin.innerHTML = `<strong>Erro: </strong>Email ou senha inválidos`;
        document.getElementById("btn-criar").disabled = false;
        return;
      }

      throw new Error(
        dadosErro.erro || `Erro na requisição: ${response.status}`,
      );
    }

    // abre a pagina indicada pela resposta
    // Se o backend respondeu com redirect (302), a propriedade .url conterá o destino final
    if (response.redirected) {
      // segue para a pagina indicada pelo servidor
      window.location.href = response.url;
    }
  } catch (e) {
    // registra o erro e libera o botao para tentar novamente
    console.error("Erro ao processar login:", e);
    document.getElementById("btn-criar").disabled = false;
  }
}

// envia os dados para criar o perfil do usuario
async function criarUsuario(event) {
  // impede que o envio recarregue a pagina
  event.preventDefault();

  // pega os valores preenchidos no formulario
  const dadosForm = new FormData(event.target);

  // evita varios envios enquanto a resposta nao chega
  document.getElementById("btn-criar").disabled = true;

  // organiza os dados antes de enviar
  const dados = {
    // prepara os dados e muda altura e peso para centimetros e gramas
    nome: dadosForm.get("nome").trim(),
    avatar: parseInt(dadosForm.get("avatar")), // 1 a 12
    idade: parseInt(dadosForm.get("idade")),
    altura: dadosForm.get("altura")
      ? Math.round(Number(dadosForm.get("altura")) * 100)
      : null,
    peso: parseInt(dadosForm.get("peso")) * 1000,
  };

  try {
    // envia os dados para salvar o perfil
    const resposta = await fetch("/api/usuario/usuario", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // envia o objeto obtido pelo formulario
      // transforma em json formatado para o backend reconhecer
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      // informa que nao foi possivel salvar os dados
      const erro = await resposta.json().catch(() => ({}));
      document.getElementById("btn-criar").disabled = false;
      throw new Error(erro.message || `Erro ${resposta.status}`);
    }

    // abre a pagina indicada pela resposta
    // redirecionando para onde o back respondeu
    if (resposta.redirected) {
      window.location.href = resposta.url;
    }
  } catch (err) {
    // mostra o erro e libera o botao para tentar de novo
    console.error(err);
    document.getElementById("btn-criar").disabled = false;
  }
}
