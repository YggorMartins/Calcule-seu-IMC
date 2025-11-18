const form = document.querySelector("#form");

// Adiciona um ouvinte de evento para o envio do formulário
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const inputWeight = event.target.querySelector("#weight");
  const inputHeight = event.target.querySelector("#height"); //pega o valor da altura

  const weight = Number(inputWeight.value); //pega o valor do peso e transforma em número
  const height = Number(inputHeight.value);

  if (!weight) {
    setResult("Peso inválido", false);
    return;
  }

  if (!height) {
    setResult("Altura inválida", false);
    return;
  }

  const imc = getImc(weight, height); //chama a função para calcular o IMC
  const imcCategory = getImcCategory(imc);

  const message = `Seu IMC é ${imc} (${imcCategory}).`;

  setResult(message, true);
});

// Função para calcular o IMC
function getImc(weight, height) {
  const imc = weight / (height * height);
  return imc.toFixed(2);
}

// Função para criar um parágrafo com uma classe específica
function createParagraph() {
  const p = document.createElement("p");
  return p;
}

// Função para exibir a mensagem de resultado
function setResult(message, isValid) {
  const result = document.querySelector("#result");
  result.innerHTML = "";

  const p = createParagraph();

  if (isValid) {
    p.classList.add("valid");
  } else {
    p.classList.add("invalid");
  }

  p.innerHTML = message;
  result.appendChild(p);
}

// Função para determinar a categoria do IMC
function getImcCategory(imc) {
  const categories = [ 
    "Abaixo do peso",
    "Peso normal",
    "Sobrepeso",
    "Obesidade grau 1",
    "Obesidade grau 2",
    "Obesidade grau 3",
  ];
  if (imc > 39.9) {
    return categories[5];
  }
  if (imc >= 34.9) {
    return categories[4];
  }
  if (imc >= 29.9) {
    return categories[3];
  }
  if (imc >= 24.9) {
    return categories[2];
  }
  if (imc >= 18.5) {
    return categories[1];
  } else {
    return categories[0];
  }
}
