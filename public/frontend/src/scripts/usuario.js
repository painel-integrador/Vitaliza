// pega os locais onde os dados do perfil serao mostrados
const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const altura = document.getElementById("altura");
const peso = document.getElementById("peso");
const avatar = document.getElementById("avatar");
const criadoEm = document.getElementById("criado-em");

const naoInformado = "Não informado";

// transforma a data em um formato facil de ler
const formatarData = (valor) => {
  // usa o texto padrao quando nao ha uma data
  if (!valor) return naoInformado;

  // transforma o valor recebido em uma data
  const data = new Date(valor);
  // usa o texto padrao se a data nao for valida
  if (isNaN(data)) return naoInformado;

  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// Preenche o HTML a partir de um objeto usuário
const preencherPerfil = (usuario) => {
  // mostra o nome ou um texto padrao
  nome.innerText = usuario.nome || naoInformado;

  // escolhe a imagem do avatar ou uma imagem padrao
  avatar.src = usuario.avatar
    ? `src/assets/images/avatar/${usuario.avatar}.svg`
    : "src/assets/images/avatar/0.jpg";

  // mostra os dados do perfil ou o texto padrao
  idade.innerText = usuario.idade ? `${usuario.idade} anos` : naoInformado;
  altura.innerText = usuario.altura ? `${usuario.altura} cm` : naoInformado;
  peso.innerText = usuario.peso ? `${usuario.peso / 1000} kg` : naoInformado;
  criadoEm.innerText = formatarData(usuario.criado_em);
};

const carregarDadosUsuario = async () => {
  try {
    // procura os dados da conta pelo endereco
    const response = await fetch(`/api/usuario/usuario/me`, {
      method: "GET",
    });
    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    const usuario = await response.json();
    // mostra os dados recebidos na pagina
    preencherPerfil(usuario);
  } catch (e) {
    console.error(`Erro ao processar dados do usuário: ${e}`);
    alert("Não foi possível carregar os dados do usuário.");
  }
};

// Versão de teste
// mostra dados de exemplo no perfil
const carregarDadosUsuario2 = () => {
  preencherPerfil({
    nome: "Exemplo",
    avatar: 5,
    altura: 168,
    idade: 23,
    peso: 78000,
    criado_em: Date.now(),
  });
};

carregarDadosUsuario();
