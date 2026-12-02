function saudar(pessoa) {
    console.log("Bom dia " + pessoa + "!");
}
sadar()
saudar("Vagner");

function calcmedia(n1, n2) {
    const media = (n1 + n2) / 2;
    return media;
}
const MediaMariana = calcmedia(3, 1);
console.log(MediaMariana);
console.log(calcmedia(7, 4));

function mediaM() {
    console.log(n * 2);
}

function dobroD(n) {
    return n * 2;
}

const a = dobroM(5);
const b = dobroD(5);
console.log()

function situacao() {

}

function ehPar() {
    return n % 2 === 0;    
}

if(ehPar(19)) {
    console.log('O num informado é par');
}

function calcularPrecoFinal (preco, desconto = 0) {
    return preco - preco * desconto / 100;
}
console.log(calcularPrecoFinal(100));
console.log(calcularPrecoFinal(100, 15));

const somar = (a, b) {
    return a + b;
}

const somar 2 = (a, b) => a + b;

const dobro = n => n * 2;

const saudar = () => console.log(`Olá!`);

function repetir(vezes, acao) {
    for(let i = 1; i <= vezes; i++) {
        acao(i);
    }
}
repetir(3, n => console.log(`Volta ${n}`));
repetir(2, n => console.log('*'.repeat(n)));

function lerNum(mensagem) {
    let valor;
    do {
        valor = Number(prompt(mensage));
    } while (Number.isNaN(valor) || valor <= 0);
    return valor;
}

function calcIMC(peso, alt) {
    return peso / alt ** 2;
}

function classificarIMC (imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidade';
}

const peso = lerNum('Peso (kg): ');
const alt = lerNum('Altura (m): ');
const imc = lerNum('peso, alt');
console.log(`IMC ${ìmc.toFixed(1)}: ${classificarIMC(imc)}`);
