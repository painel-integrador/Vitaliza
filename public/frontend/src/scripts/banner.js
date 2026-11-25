// adiciona os plugins
gsap.registerPlugin(Draggable);
gsap.registerPlugin(InertiaPlugin);

let modoAtivo = null;
let draggablesAtivos = [];

// muda a aparencia dos elementos ao clicar neles
// adiciona a propriedade de apagavel e texto
// se o modoAtivo for apagagavel ou texto
document.querySelectorAll(".fun").forEach((elemento) => {
  // escolhe o efeito de acordo com o modo ativo
  elemento.addEventListener("click", () => {
    switch (modoAtivo) {
      case "apagavel":
        // aplica um nivel de apagado por clique
        if (!elemento.classList.contains("apagado-1")) {
          elemento.classList.add("apagado-1");
        } else if (!elemento.classList.contains("apagado-2")) {
          elemento.classList.add("apagado-2");
        }
        return;

      case "texto":
        // add e remove para ser um loop
        // passa para o proximo estilo de texto
        if (!elemento.classList.contains("font-2")) {
          elemento.classList.add("font-2");
          elemento.classList.remove("font-1");
        } else if (!elemento.classList.contains("font-3")) {
          elemento.classList.add("font-3");
        } else if (!elemento.classList.contains("font-4")) {
          elemento.classList.add("font-4");
        } else if (!elemento.classList.contains("font-1")) {
          elemento.classList.add("font-1");
          elemento.classList.remove("font-2");
          elemento.classList.remove("font-3");
          elemento.classList.remove("font-4");
        }
        return;
    }
  });
});

// desativa o modo atual e limpa os elementos
// tira o gsap e as classes dos elementos ativos
function destruirFun() {
  // remove o gsap
  // para qualquer movimento ou giro que ainda esteja ativo
  draggablesAtivos.forEach((draggable) => draggable.kill());
  // limpa o array
  draggablesAtivos = [];

  // remove as classes
  document.querySelectorAll(".fun").forEach((elemento) => {
    elemento.classList.remove("movel", "giravel", "apagavel", "font");
  });

  // remove o ativo dos botoes no header
  document
    .querySelectorAll(
      ".btn-fun-bar-1, .btn-fun-bar-2, .btn-fun-bar-3, .btn-fun-bar-4, .btn-fun-bar-5",
    )
    .forEach((botao) => botao.classList.remove("active"));
}

// ativa o modo escolhido e marca o botao
function selecionarModo(modo, botao) {
  // quando clica no mesmo botão, desativa o modo
  if (modoAtivo === modo) {
    destruirFun();
    modoAtivo = null;
    return;
  }

  // desativa o modo anterior
  destruirFun();
  // atualiza o modo
  modoAtivo = modo;

  if (modo === "movel") {
    // adiciona a classe movel para cada elemento
    document.querySelectorAll(".fun").forEach((elemento) => {
      elemento.classList.add("movel");
    });

    // adiciona o gsap para os elementos com classe fun
    draggablesAtivos = Draggable.create(".fun", {
      type: "x,y",
      inertia: true,
      // limita o movimento ao conteudo principal
      bounds: "main",
    });
  } else if (modo === "giravel") {
    // adiciona a classe giravel para cada elemento
    document.querySelectorAll(".fun").forEach((elemento) => {
      elemento.classList.add("giravel");
    });

    // adiciona o gsap para os elementos com classe fun
    draggablesAtivos = Draggable.create(".fun", {
      type: "rotation",
      // deixa o movimento continuar depois de soltar
      inertia: true,
    });
  } else if (modo === "apagavel") {
    // adiciona a classe apagavel para cada elemento
    document.querySelectorAll(".fun").forEach((elemento) => {
      elemento.classList.add("apagavel");
    });
  } else if (modo === "texto") {
    // adiciona a classe font para cada elemento
    document.querySelectorAll(".fun").forEach((elemento) => {
      elemento.classList.add("font");
    });
  }

  const classeBotao = {
    movel: ".btn-fun-bar-3",
    giravel: ".btn-fun-bar-4",
    apagavel: ".btn-fun-bar-1",
    texto: ".btn-fun-bar-2",
  }; // usa o objeto para colocar o modo para a classe do botão correspondente
  // o modo é um dos valores: "movel", "giravel", "apagavel", "texto", no array, ele
  // junta os botoes com o modo: ex: "movel" -> ".btn-fun-bar-3"

  // adiciona o active para o botao com o modo certo
  // busca o botao ligado ao modo escolhido
  document.querySelectorAll(classeBotao[modo]).forEach((botaoModo) => {
    botaoModo.classList.add("active");
  });
}

// funcoes usadas pelos botoes da pagina
// cada funcao escolhe um efeito diferente
function movel(botao) {
  selecionarModo("movel", botao);
}

function giravel(botao) {
  selecionarModo("giravel", botao);
}

function apagavel(botao) {
  selecionarModo("apagavel", botao);
}

function texto(botao) {
  selecionarModo("texto", botao);
}
