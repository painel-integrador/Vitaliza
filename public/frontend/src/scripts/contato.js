// envia a mensagem preenchida no formulario
async function enviarMensagem(event) {
  // impede que o envio recarregue a pagina
  event.preventDefault();

  // pega os dados do formulario
  // { nome, email, mensagem }
  const form = document.getElementById("formulario");
  // prepara os valores do formulario para enviar
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);
  const botaoEnviar = document.getElementById("botao-enviar");

  // evita enviar a mesma mensagem varias vezes
  // quando da erro, habilita o botao denovo
  botaoEnviar.disabled = true;

  try {
    // envia os dados para o servidor
    const response = await fetch("/api/mensagem/mensagem", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // envia o objeto obtido pelo formulario
      // transforma em json formatado para o backend reconhecer
      body: JSON.stringify(dados),
    });

    // se responder sem ser 200
    if (!response.ok) {
      // mostra o motivo do erro e libera o botao
      const dadosErro = await response.json();

      // avisa a pessoa e deixa o form pronto para outra tentativa
      alert(dadosErro.erro || `Erro na requisição: ${response.status}`);
      botaoEnviar.disabled = false;

      // envia o erro para ser tratado no catch
      throw new Error(
        dadosErro.erro || `Erro na requisição: ${response.status}`,
      );
    }

    // abre a pagina que é redirecionada pelo backend
    // ou volta para o inicio
    if (response.redirected) {
      window.location.href = response.url;
    } else {
      window.location.href = "/";
    }
  } catch (e) {
    // coloca o erro na tela
    console.log("Erro ao processar envio de mensagem:", e);

    // ativa o botao caso aconteca algum problema
    botaoEnviar.disabled = false;
  }
}
