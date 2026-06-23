# Calculadora de Partidas Rankeadas

Projeto desenvolvido como parte de um desafio de lógica de programação da DIO. A aplicação calcula o saldo de partidas ranqueadas de um jogador e define seu nível com base na quantidade de vitórias.

## Objetivo

Criar uma função que receba a quantidade de vitórias e derrotas de um jogador. O saldo é calculado pela seguinte operação:

```text
saldo de vitórias = vitórias - derrotas
```

Depois do cálculo, o jogador é classificado em um dos níveis disponíveis.

## Classificação

| Vitórias | Nível |
|---:|---|
| Até 10 | Ferro |
| 11 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| 101 ou mais | Imortal |

A faixa de até 10 vitórias foi adotada para que nenhum valor fique sem classificação.

## Conceitos utilizados

O projeto utiliza variáveis, operadores aritméticos, estruturas condicionais, funções, validação de dados e laços de repetição.

## Tecnologias

- JavaScript
- Node.js
- Git
- GitHub

## Estrutura do projeto

```text
calculadora-partidas-rankeadas/
├── index.js
├── testes.js
├── README.md
└── .gitignore
```

O arquivo `index.js` contém a solução principal. O arquivo `testes.js` apresenta vários jogadores e utiliza um laço de repetição para testar todas as classificações.

## Como executar

É necessário ter o Node.js instalado.

Clone o repositório:

```bash
git clone https://github.com/cmosantos/calculadora-partidas-rankeadas.git
```

Entre na pasta:

```bash
cd calculadora-partidas-rankeadas
```

Execute a solução principal:

```bash
node index.js
```

Para executar os exemplos com vários jogadores:

```bash
node testes.js
```

## Exemplo de saída

```text
O Herói tem de saldo de 62 e está no nível de Diamante
```

## Solução principal

```javascript
function calcularNivelRankeado(vitorias, derrotas) {
  const saldoVitorias = vitorias - derrotas;
  let nivel;

  if (vitorias <= 10) {
    nivel = "Ferro";
  } else if (vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { saldoVitorias, nivel };
}
```

## Autor

Desenvolvido por Claudio Santos como parte de sua jornada de estudos em lógica de programação, JavaScript e desenvolvimento de soluções.
