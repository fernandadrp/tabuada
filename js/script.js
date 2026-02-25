//seleção de elementos
const multiplicationForm = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#multiplicator");

const multiplicationTitle = document.querySelector(
  "#multiplication-title span"
);

const multiplicationTable = document.querySelector(
  "#multiplication-operations"
);

//Funções

// Função que cria a tabuada
const createTable = (number, multiplicatorNumber) => {
  multiplicationTable.innerHTML = ""; // Limpa o conteúdo anterior da tabuada

  for (i = 1; i <= multiplicatorNumber; i++) {
    // Loop de 1 até o número do multiplicador

    const result = number * i; // Calcula o resultado da multiplicação

    // Cria o HTML da linha de operação dinamicamente
    const template = `<div class="row">
                      <div class="operation">${number} x ${i} =</div>
                      <div class="result">${result}</div>
                      </div>`;

    // Converte o template em elementos HTML
    const parser = new DOMParser();
    const htmlTemplate = parser.parseFromString(template, "text/html");
    const row = htmlTemplate.querySelector(".row"); // Seleciona a linha gerada
    multiplicationTable.appendChild(row); // Adiciona a linha ao container da tabuada
  }

  // Atualiza o título com o número base
  multiplicationTitle.innerText = number;
};

//Eventos
// Evento de envio do formulário
multiplicationForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Impede o recarregamento da página ao enviar o formulário

  const multiplicationNumber = +numberInput.value; // Converte o valor do input para número
  const multiplicatorNumber = +multiplicationInput.value; // Converte o valor do input para número

  if (!multiplicationNumber || !multiplicatorNumber) return; // Verifica se os valores são válidos

  createTable(multiplicationNumber, multiplicatorNumber); // Chama a função para criar a tabuada
});
