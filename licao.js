//exercicio 1 Cálculo Simples

let codPeca1 = Number(prompt("Digite o codigo da primeira peça:"))
let numeroPecas1 = Number(prompt("Digite a quantide que deseja levar da primeira peça:"))
let valorUnitarioPeca1 = parseFloat(prompt("Digite o preço da primeira peça:"))

let codPeca2 = Number(prompt("Digite o codigo da segunda peça:"))
let numeroPecas2 = Number(prompt("Digite a quantide que deseja levar da segunda peça:"))
let valorUnitarioPeca2 = parseFloat(prompt("Digite o preço da segunda peça:"))

let conta = parseFloat(numeroPecas1 * valorUnitarioPeca1 + numeroPecas2 * valorUnitarioPeca2)

alert(`Valor total da compra: R$ ${conta.toFixed(2)}`)



// exercicio 2 Salário com Bônus

let primeiroNomeVedendor = prompt("Digite o seu primeiro nome:")
let salarioFixo = parseFloat(prompt(" Digite seu salario Fixo:"))
let montanteTotal = parseFloat(prompt("Digite seu montante total:"))

let conta2 = parseFloat(salarioFixo + (montanteTotal*0.15))

alert(`Total = R$ ${conta2.toFixed(2)}`)



//exercicio 3 Consumo

let x = Number(prompt("Digite a distancia total percorrida:"))
let y = parseFloat(prompt("Digite o total de combustível gasto:"))

let conta3 = parseFloat(x/y)

alert(`${conta3.toFixed(3)} km/l`)



//exercicio 4 Fórmula de Bhaskara

let a = parseFloat(prompt("DIgite o valor de A:"))
let b = parseFloat(prompt("DIgite o valor de B:"))
let c = parseFloat(prompt("DIgite o valor de C:"))

let delta = parseFloat((b * b)-4 * a * c)

if(a === 0 || delta < 0){
    alert("Imposivel caucular")
} else{
    let bhaskaraPositivo = parseFloat((-b + (Math.sqrt(delta))) / (2 * a))
    let bhaskaraNegativo = parseFloat((-b - (Math.sqrt(delta))) / (2 * a))

    alert(`R1 = ${bhaskaraPositivo.toFixed(5)}`)
    alert(`R2 = ${bhaskaraNegativo.toFixed(5)}`)
}