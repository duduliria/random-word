const lista = [
  "Café",
  "Código",
  "Bug",
  "Deploy",
  "Git",
  "Terminal",
  "Linux",
  "Front-end",
  "Back-end",
  "JavaScript",
  "React",
  "API",
  "Commit",
  "Push",
  "Pull",
  "Debug",
  "Erro 404",
  "Stack Overflow",
  "Framework",
  "Refatoração",
  "Build",
  "Servidor",
  "Banco de Dados",
  "Variável",
  "Função",
  "Objeto",
  "Array",
  "Loop",
  "Promise",
  "Async",
  "Await",
  "Cerveja",
  "Pizza",
  "Madrugada",
  "Deadline",
  "Gambiarra",
  "Café frio",
  "Bug misterioso",
  "Funciona na minha máquina",
];

const btnComecar = document.querySelector("#start");
const palavra = document.querySelector("#word");
const btnParar = document.querySelector("#stop");
const contadorDeTrocas = document.querySelector("#quantity-word");
const btnVoltarPalavra = document.querySelector("#prev");
let contador = 0;
let palavraAtual;
let intervalo;
let indiceSorteado;
let array = [];

function intervaloTroca() {
  if (lista.length <= 1) {
    alert("Nao e possivel fazer troca com apenas uma palavra");
    return;
  }

  intervalo = setInterval(() => {
    do {
      indiceSorteado = Math.floor(Math.random() * lista.length);
    } while (lista[indiceSorteado] === palavraAtual);

    trocarPalavra(indiceSorteado);

    if (!palavraAtual) {
      array.push(palavraAtual);
    }

    palavraAtual = lista[indiceSorteado];

    contadorDeTrocas.innerText = contador++;
  }, 1000);

  btnComecar.disabled = true;
}

function trocarPalavra(palavraTrocada) {
  return (palavra.innerText = lista[palavraTrocada]);
}

function voltarAPalavraAntiga() {
  if (array.length === 0) return;
  palavraAtual = array.pop();
  palavra.innerText = palavraAtual;

  contador--;
  contadorDeTrocas.innerText = contador;
}

function pararTroca() {
  clearInterval(intervalo);
  btnComecar.disabled = false;
}

btnComecar.addEventListener("click", intervaloTroca);
btnParar.addEventListener("click", pararTroca);
btnVoltarPalavra.addEventListener("click", voltarAPalavraAntiga);
