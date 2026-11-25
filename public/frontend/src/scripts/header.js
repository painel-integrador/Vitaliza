// guarda os itens usados pelo menu e pelo perfil
let isMenuAberto = false;
let botaoMenu = document.getElementById("menu-hamburguer");
let botaoFechar = document.getElementById("menu-fechar");
let menuMobile = document.getElementById("menu-mobile");
let cabecalho = document.querySelector("header");
let perfilMobile = document.getElementById("perfil-mobile");
let perfilDesktop = document.getElementById("perfil-desktop");
let html = document.documentElement;
// recupera o tema escolhido antes
let temaSalvo = localStorage.getItem("tema");

// usa o tema salvo ou define o tema claro
if (temaSalvo === "light" || temaSalvo === "dark") {
  html.dataset.theme = temaSalvo;
} else {
  html.dataset.theme = "light";
}

// troca o tema e guarda a escolha
document.querySelectorAll("[data-theme-toggle]").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    // alterna entre o tema claro e o escuro
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
    // guarda a escolha para a proxima visita
    localStorage.setItem("tema", html.dataset.theme);
  });
});

// abre ou fecha o menu de celular
function menu() {
  // Menu fechado vai abrir
  // troca os botoes de abrir e fechar
  botaoMenu.classList.toggle("invisivel");

  botaoFechar.classList.toggle("invisivel");

  menuMobile.classList.toggle("invisivel");

  // guarda o estado e atualiza o cabecalho
  isMenuAberto = !menuMobile.classList.contains("invisivel");
  cabecalho.classList.toggle("menu-aberto", isMenuAberto);
}

// verifica se existe uma conta conectada e mostra o perfil
async function checarAutenticacao() {
  try {
    // pede os dados da conta conectada
    const response = await fetch("/api/auth/me");
    if (response.ok && response.status === 200) {
      // usa o avatar recebido para mostrar o perfil
      const dados = await response.json();

      if (perfilMobile) {
        // mostra o perfil no menu de celular
        perfilMobile.classList.remove("invisivel");
        const imagemMobile = perfilMobile.querySelector("img");
        if (imagemMobile) {
          imagemMobile.src = `src/assets/images/avatar/${dados.avatar}.svg`;
        }
      }

      if (perfilDesktop) {
        // mostra o perfil no cabecalho de computador
        perfilDesktop.classList.remove("invisivel");
        const imagemDesktop = perfilDesktop.querySelector("img");
        if (imagemDesktop) {
          imagemDesktop.src = `src/assets/images/avatar/${dados.avatar}.svg`;
        }
      }
    }
  } catch (erro) {
    console.error("Usuário não autenticado ou erro na API", erro);
  }
}

checarAutenticacao();

// encerra a sessao da conta atual
async function sair() {
  try {
    // pede ao servidor para encerrar a sessao
    const response = await fetch("/api/auth/sair", {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    // Se o backend respondeu com redirect (302), a propriedade .url conterá o destino final
    if (response.redirected) {
      // segue para a pagina indicada pelo servidor
      window.location.href = response.url;
    }
  } catch (e) {
    console.error("Erro ao processar logout:", e);
  }
}
