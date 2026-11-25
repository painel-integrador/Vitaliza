// prepara os menus que abrem ao clicar
// seleciona todos os elementos com a classe drop hover
document.querySelectorAll(".drop-hover").forEach((dropdown) => {
  // procura o link ou botao que controla o menu
  const drop = dropdown.querySelector(":scope > a, :scope > button");

  // abre ou fecha o menu quando clicado
  drop.addEventListener("click", (event) => {
    event.preventDefault();
    // adiciona a classe quando abre e remove quando fecha
    dropdown.classList.toggle("drop-aberto");
  });
});
