// anima os titulos quando aparecem na tela
// adiciona os plugins
gsap.registerPlugin(ScrollTrigger, SplitText);

// pega todos os h2 e h3
// cada titulo vai receber o efeito ao aparecer na tela
document.querySelectorAll("h2, h3").forEach((titulo) => {
  // exclue os titulos que já tem o wavy
  if (titulo.classList.contains("titulo-wavy")) {
    return;
  }
  // adiciona a animação
  // separa o titulo em palavras para animar cada uma
  SplitText.create(titulo, {
    type: "words",
    autoSplit: true,
    onSplit(self) {
      // coloca para ficar desativado por padrao -> aparece enquanto scrolla
      // deixa as palavras quase invisiveis e um pouco abaixo
      gsap.set(self.words, { opacity: 0.1, top: 8 });

      // mostra as palavras conforme a pagina desce
      return gsap.to(self.words, {
        opacity: 1,
        top: 0,
        ease: "none",
        duration: 0.3,
        stagger: 0.2, // palavra por palavra
        scrollTrigger: {
          trigger: titulo,
          start: "top 99%", // a partir de 1% começa a transicão
          end: "top 55%", // acaba em 45%
          scrub: true, // funciona conforme scrolla
        },
      });
    },
  });
});
