function exercicio1() {
  console.log("=== Exercício 1 ===");
  let c1 = prompt("Conceito do 1º trimestre (A, B, C ou D):").toUpperCase();
  let c2 = prompt("Conceito do 2º trimestre (A, B, C ou D):").toUpperCase();
  let c3 = prompt("Conceito do 3º trimestre (A, B, C ou D):").toUpperCase();

  let f1 = Number(prompt("Frequência do 1º trimestre (0 a 100):"));
  let f2 = Number(prompt("Frequência do 2º trimestre (0 a 100):"));
  let f3 = Number(prompt("Frequência do 3º trimestre (0 a 100):"));

  let mediaFreq = (f1 + f2 + f3) / 3;

  if (c1 !== "D" && c2 !== "D" && c3 !== "D" && mediaFreq >= 75) {
    console.log("Aprovado(a) em LAEC!");
  } else {
    console.log("Reprovado(a) em LAEC.");
  }
}

function exercicio2() {
  console.log("=== Exercício 2 ===");
  const frase = prompt("Digite uma frase:");
  const vogais = [];
  const consoantes = [];

  for (const caractere of frase) {
    const base = caractere.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    if (/[aeiou]/.test(base)) {
      vogais.push(caractere);
    } else if (/[a-z]/.test(base)) {
      consoantes.push(caractere);
    }
  }

  console.log("Vogais:", vogais.join(""));
  console.log("Consoantes:", consoantes.join(""));
}

function exercicio3() {
  console.log("=== Exercício 3 ===");
  const n1 = Number(prompt("Digite o primeiro número:"));
  const n2 = Number(prompt("Digite o segundo número:"));

  const soma = n1 + n2;
  const produtoPeloQuadrado = n1 * (n2 ** 2);
  const quadradoPrimeiro = n1 ** 2;
  const raizSomaQuadrados = Math.sqrt((n1 ** 2) + (n2 ** 2));
  const senoDiferenca = Math.sin(n1 - n2);

  console.log(`a) Soma: ${soma}`);
  console.log(`b) Produto do primeiro pelo quadrado do segundo: ${produtoPeloQuadrado}`);
  console.log(`c) Quadrado do primeiro número: ${quadradoPrimeiro}`);
  console.log(`d) Raiz quadrada da soma dos quadrados: ${raizSomaQuadrados.toFixed(4)}`);
  console.log(`e) Seno da diferença (n1 - n2): ${senoDiferenca.toFixed(4)}`);
}

function exercicio4() {
  console.log("=== Exercício 4 ===");
  const valor1 = Number(prompt("Digite o primeiro valor:"));
  const operador = prompt("Digite o operador (+, -, *, /):").trim();
  const valor2 = Number(prompt("Digite o segundo valor:"));

  let resultado;

  switch (operador) {
    case "+":
      resultado = valor1 + valor2;
      break;
    case "-":
      resultado = valor1 - valor2;
      break;
    case "*":
      resultado = valor1 * valor2;
      break;
    case "/":
      resultado = valor2 !== 0 ? valor1 / valor2 : "Erro (divisão por zero)";
      break;
    default:
      resultado = "Operador inválido";
  }

  console.log(`${valor1} ${operador} ${valor2} = ${resultado}`);
}

function exercicio5() {
  console.log("=== Exercício 5 ===");

  function escolherOpcao() {
    const menu =
      "Opções de pagamento:\n" +
      "1 - À vista com 10% de desconto\n" +
      "2 - Em 2 vezes (preço da etiqueta)\n" +
      "3 - De 3 até 10 vezes com 3% de juros ao mês (compras acima de R$ 100,00)";

    console.log(menu);
    return Number(prompt(`${menu}\n\nDigite a opção desejada (1, 2 ou 3):`));
  }

  function pagarAVista(total) {
    const valorFinal = total * 0.90;
    console.log(`À vista (10% de desconto): R$ ${valorFinal.toFixed(2)}`);
  }

  function pagarEmDuasVezes(total) {
    const parcela = total / 2;
    console.log(`Em 2x sem juros: 2 prestações de R$ ${parcela.toFixed(2)} (Total: R$ ${total.toFixed(2)})`);
  }

  function pagarParceladoComJuros(total) {
    if (total <= 100) {
      console.log("Opção disponível apenas para compras acima de R$ 100,00.");
      return;
    }

    const parcelas = Number(prompt("Em quantas vezes deseja parcelar (3 a 10)?"));

    if (parcelas < 3 || parcelas > 10 || !Number.isInteger(parcelas)) {
      console.log("Número de parcelas inválido. Escolha entre 3 e 10.");
      return;
    }

    const valorTotal = total * Math.pow(1.03, parcelas);
    const valorParcela = valorTotal / parcelas;

    console.log(
      `Em ${parcelas}x com 3% de juros ao mês: ${parcelas} prestações de R$ ${valorParcela.toFixed(2)} (Total: R$ ${valorTotal.toFixed(2)})`
    );
  }

  const totalGasto = Number(prompt("Digite o total gasto pelo cliente (R$):"));
  const opcao = escolherOpcao();

  if (opcao === 1) {
    pagarAVista(totalGasto);
  } else if (opcao === 2) {
    pagarEmDuasVezes(totalGasto);
  } else if (opcao === 3) {
    pagarParceladoComJuros(totalGasto);
  } else {
    console.log("Opção inválida.");
  }
}

function exercicio6() {
  console.log("=== Exercício 6 ===");
  const salario = Number(prompt("Digite o salário do funcionário (R$):"));
  const tempoServico = Number(prompt("Digite o tempo de serviço (em anos):"));

  const percentual = tempoServico >= 6 ? 0.20 : 0.10;
  const bonus = salario * percentual;

  console.log(`Bônus recebido (${percentual * 100}%): R$ ${bonus.toFixed(2)}`);
}

function exercicio7() {
  console.log("=== Exercício 7 ===");
  const inicio = parseInt(prompt("Digite um número inteiro:"), 10);
  const fim = inicio + 1000;

  const pares = [];
  const impares = [];
  const mult3 = [];
  const mult4 = [];
  const mult5 = [];

  for (let i = inicio; i <= fim; i++) {
    if (i % 2 === 0) {
      pares.push(i);
    } else {
      impares.push(i);
    }

    if (i % 3 === 0) mult3.push(i);
    if (i % 4 === 0) mult4.push(i);
    if (i % 5 === 0) mult5.push(i);
  }

  console.log("Pares:", pares);
  console.log("Ímpares:", impares);
  console.log("Múltiplos de 3:", mult3);
  console.log("Múltiplos de 4:", mult4);
  console.log("Múltiplos de 5:", mult5);
}

function exercicio8() {
  console.log("=== Exercício 8 ===");
  const numero = parseInt(prompt("Digite um número maior que zero:"), 10);

  if (numero <= 0 || Number.isNaN(numero)) {
    console.log("Valor inválido. Informe um número maior que zero.");
    return;
  }

  const escolha = Number(
    prompt(
      "Como deseja agrupar os valores?\n" +
      "1 - Números pares\n" +
      "2 - Números ímpares\n" +
      "3 - Múltiplos de 5"
    )
  );

  const resultado = [];

  for (let i = 1; i <= numero; i++) {
    if (escolha === 1 && i % 2 === 0) resultado.push(i);
    if (escolha === 2 && i % 2 !== 0) resultado.push(i);
    if (escolha === 3 && i % 5 === 0) resultado.push(i);
  }

  if (![1, 2, 3].includes(escolha)) {
    console.log("Opção inválida.");
  } else if (resultado.length === 0) {
    console.log("Para este grupo de números não foi possível apresentar os valores.");
  } else {
    console.log("Valores encontrados:", resultado.join(", "));
  }
}

function exercicio9() {
  console.log("=== Exercício 9 ===");
  const fibonacci = [1, 1];

  for (let i = 2; i < 30; i++) {
    fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
  }

  console.log("30 primeiros termos de Fibonacci:", fibonacci.join(", "));
}

function exercicio10() {
  console.log("=== Exercício 10 ===");
  const numero = parseInt(prompt("Digite um número maior que zero:"), 10);

  if (numero <= 0 || Number.isNaN(numero)) {
    console.log("Valor inválido. Informe um número maior que zero.");
    return;
  }

  const escolha = Number(
    prompt(
      "Como deseja agrupar os valores entre 1 e " + numero + "?\n" +
      "1 - Números pares\n" +
      "2 - Números ímpares\n" +
      "3 - Múltiplos de 6"
    )
  );

  const resultado = [];

  for (let i = 1; i <= numero; i++) {
    if (escolha === 1 && i % 2 === 0) resultado.push(i);
    if (escolha === 2 && i % 2 !== 0) resultado.push(i);
    if (escolha === 3 && i % 6 === 0) resultado.push(i);
  }

  if (![1, 2, 3].includes(escolha)) {
    console.log("Opção inválida.");
  } else if (resultado.length === 0) {
    console.log("Para este grupo de números não foi possível apresentar os valores.");
  } else {
    console.log("Valores encontrados:", resultado.join(", "));
  }
}

function exercicio11() {
  console.log("=== Exercício 11 ===");
  let noIntervalo = 0;

  for (let i = 1; i <= 50; i++) {
    const num = Number(prompt(`Digite o ${i}º número (de 50):`));
    if (num >= 30 && num <= 90) {
      noIntervalo++;
    }
  }

  console.log(`Quantidade de números entre 30 e 90: ${noIntervalo}`);
}

function exercicio12() {
  console.log("=== Exercício 12 ===");
  const horas = Number(prompt("Digite a quantidade de horas:"));
  const minutos = horas * 60;
  const segundos = horas * 3600;

  console.log(`${horas} hora(s) equivale(m) a ${minutos} minutos ou ${segundos} segundos.`);
}

function exercicio13() {
  console.log("=== Exercício 13 ===");
  let somaPares = 0;
  let somaImpares = 0;

  for (let i = 1; i <= 20; i++) {
    const num = parseInt(prompt(`Digite o ${i}º número inteiro (de 20):`), 10);

    if (num % 2 === 0) {
      somaPares += num;
    } else {
      somaImpares += num;
    }
  }

  console.log(`Soma dos números pares: ${somaPares}`);
  console.log(`Soma dos números ímpares: ${somaImpares}`);
}

function exercicio14() {
  console.log("=== Exercício 14 ===");
  const cotacaoDolar = Number(prompt("Digite a cotação atual do dólar (em R$):"));
  const quantidadeDolares = Number(prompt("Digite a quantidade de dólares disponíveis (US$):"));

  const valorEmReais = cotacaoDolar * quantidadeDolares;

  console.log(`US$ ${quantidadeDolares.toFixed(2)} equivale a R$ ${valorEmReais.toFixed(2)}.`);
}

function exercicio15() {
  console.log("=== Exercício 15 ===");
  const primeiroTermo = Number(prompt("Digite o primeiro termo da PG:"));
  const razao = Number(prompt("Digite a razão da PG:"));

  const termosPG = [];
  let termoAtual = primeiroTermo;

  for (let i = 0; i < 30; i++) {
    termosPG.push(termoAtual);
    termoAtual *= razao;
  }

  console.log("30 primeiros termos da PG:", termosPG.join(", "));
}

function exercicio16() {
  console.log("=== Exercício 16 ===");
  const primeiroTermo = Number(prompt("Digite o primeiro termo da PA:"));
  const razao = Number(prompt("Digite a razão da PA:"));

  const termosPA = [];
  let termoAtual = primeiroTermo;

  for (let i = 0; i < 30; i++) {
    termosPA.push(termoAtual);
    termoAtual += razao;
  }

  console.log("30 primeiros termos da PA:", termosPA.join(", "));
}

function exercicio17() {
  console.log("=== Exercício 17 ===");
  const a = Number(prompt("Digite o valor de A:"));

  if (a === 0) {
    console.log("A equação não é do segundo grau. Programa encerrado.");
    return;
  }

  const b = Number(prompt("Digite o valor de B:"));
  const c = Number(prompt("Digite o valor de C:"));

  const delta = (b ** 2) - (4 * a * c);

  if (delta < 0) {
    console.log(`Delta = ${delta}. A equação não possui raízes reais. Programa encerrado.`);
  } else if (delta === 0) {
    const raiz = -b / (2 * a);
    console.log(`Delta = 0. A equação possui apenas uma raiz real: x = ${raiz}`);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log(`Delta = ${delta}. A equação possui duas raízes reais: x1 = ${x1} e x2 = ${x2}`);
  }
}

function exercicio18() {
  console.log("=== Exercício 18 ===");
  const numero = Number(prompt("Digite um número positivo:"));

  if (numero <= 0 || Number.isNaN(numero)) {
    console.log("Informe um número positivo para gerar os múltiplos menores que 1000.");
    return;
  }

  for (let i = 1; numero * i < 1000; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}

function exercicio19() {
  console.log("=== Exercício 19 ===");
  const inicio = parseInt(prompt("Digite um número inteiro:"), 10);
  const fim = inicio + 100;

  const pares = [];
  const impares = [];

  for (let i = inicio; i <= fim; i++) {
    if (i % 2 === 0) {
      pares.push(i);
    } else {
      impares.push(i);
    }
  }

  console.log("Pares:", pares.join(", "));
  console.log("Ímpares:", impares.join(", "));
}

exercicio1();
exercicio2();
exercicio3();
exercicio4();
exercicio5();
exercicio6();
exercicio7();
exercicio8();
exercicio9();
exercicio10();
exercicio11();
exercicio12();
exercicio13();
exercicio14();
exercicio15();
exercicio16();
exercicio17();
exercicio18();
exercicio19();
