// troca o sinal e mostra ou esconde a resposta
function faq(card) {
  // seleciona os elementos com a class menos e com a class mais
  const menos = card.querySelector(".menos");
  const mais = card.querySelector(".mais");

  // remove ou adiciona invisivel para o icone:
  // se estiver fechado: botao de mais visivel e menos desaparece
  // se estiver aberto: botao de menos visivel e mais desaparece
  menos.classList.toggle("invisivel");
  mais.classList.toggle("invisivel");

  // remove ou mostra o paragrafo,
  // se estiver aberto, vai fechar -> esconder
  // se estiver fechado vai abrir -> mostrar
  card.querySelector("p").classList.toggle("invisivel");
}
