function calcularCalorias(event) {
  // event é o submit do formulario, o preventDefault faz com que a pagina nao recarregue
  event.preventDefault();

  // cria um objeto a partir dos valores do form:
  // {
  //   massa, altura, idade, genero, atividade
  // }
  const form = document.getElementById("formulario");
  // le os campos e junta os valores em um objeto
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  // seleciona o local onde os resultados vao aparecer
  const resultado = document.getElementById("resultado");

  // teste para saber se todos os dados estavam indo certinho
  console.log(dados);

  // Convertendo os dados necessários para números
  // o formulario da os valores como string
  let massa = Number(dados.massa);

  // transforma a altura de metros para centimetros
  let altura = Number(dados.altura);
  altura = altura * 100;

  // muda idade para numero para usar na conta
  let idade = Number(dados.idade);

  // guarda os resultados das contas
  let calorias = 0;
  let tmb = 0;

  // Calcular taxa metabólica basal
  // usa uma conta diferente conforme o genero escolhido
  if (dados.genero === "masculino") {
    tmb = 10 * massa + 6.25 * altura - 5 * idade + 5;
  } else {
    tmb = 10 * massa + 6.25 * altura - 5 * idade - 161;
  }

  // Calcular atividade diária
  // multiplica a taxa pela atividade informada
  switch (dados.atividade) {
    case "sedentario":
      // usa o menor valor para quem quase nao se exercita
      calorias = tmb * 1.2;
      break;

    case "levemente":
      // considera exercicios leves na semana
      calorias = tmb * 1.375;
      break;

    case "moderado":
      // considera exercicios com frequencia moderada
      calorias = tmb * 1.55;
      break;

    case "muito":
      // considera bastante atividade durante a semana
      calorias = tmb * 1.725;
      break;

    case "extremo":
      // considera atividade fisica muito intensa
      calorias = tmb * 1.9;
      break;
  }

  // coloca o resultado na tela
  // arredonda os valores para numeros inteiros
  resultado.innerHTML = `
    <p class="centro">Seu <strong>gasto calórico</strong> diário deve ser por volta de: <strong>${calorias.toFixed(0)} calorias</strong></p>
    <p class="centro">Sua <strong>taxa metabólica basal</strong> é: <strong>${tmb.toFixed(0)} calorias</strong></p>
  `;
}

function calcularIMC(event) {
  // event é o submit do formulario, o preventDefault faz com que a pagina nao recarregue
  event.preventDefault();

  // cria um objeto a partir dos valores do form:
  // {
  //   massa, altura
  // }
  const form = document.getElementById("formulario");
  // le os campos do formulario
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  // seleciona o local onde o resultado vai aparecer
  const resultado = document.getElementById("resultado");
  // prepara o valor que sera calculado
  let imc = 0;

  // calculo do IMC
  // divide a massa pela altura multiplicada por ela mesma
  imc = dados.massa / (dados.altura * dados.altura);

  // coloca o resultado na tela
  // mostra o imc com duas casas depois da virgula
  resultado.innerHTML = `<p class="centro">Seu <strong>IMC</strong> é: <strong>${imc.toFixed(2)}</strong></p>`;
}

function calcularMassaIdeal(event) {
  // event é o submit do formulario, o preventDefault faz com que a pagina nao recarregue
  event.preventDefault();

  // cria um objeto a partir dos valores do form:
  // {
  //   altura, genero
  // }
  const form = document.getElementById("formulario");
  // le os campos do formulario
  const formData = new FormData(form);
  const dados = Object.fromEntries(formData);

  // seleciona o local onde o resultado vai aparecer
  const resultado = document.getElementById("resultado");

  // teste para saber se todos os dados estavam indo certinho
  console.log(dados);

  // converte a altura de metros para centimetros, ex: 1.75 -> 175
  let alturaEmCm = Number(dados.altura) * 100;
  // guarda o valor calculado da massa ideal
  let massaIdeal = 0;

  // Cálculo pela Fórmula de Devine
  // escolhe a conta conforme o genero informado
  if (dados.genero === "masculino") {
    massaIdeal = 50 + 2.3 * (alturaEmCm / 2.54 - 60);
  } else {
    massaIdeal = 45.5 + 2.3 * (alturaEmCm / 2.54 - 60);
  }

  // coloca o resultado na tela
  // mostra a estimativa com uma casa decimal
  resultado.innerHTML = `
    <p class="centro">Sua <strong>massa ideal</strong> estimada é de aproximadamente: <strong>${massaIdeal.toFixed(1)} kg</strong></p>
  `;
}
