const jogadores = [
  { nome: "Ayla", vitorias: 8, derrotas: 3 },
  { nome: "Darius", vitorias: 18, derrotas: 7 },
  { nome: "Lyra", vitorias: 42, derrotas: 12 },
  { nome: "Kael", vitorias: 73, derrotas: 21 },
  { nome: "Nyla", vitorias: 86, derrotas: 29 },
  { nome: "Orion", vitorias: 97, derrotas: 35 },
  { nome: "Zarek", vitorias: 120, derrotas: 40 }
];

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

for (const jogador of jogadores) {
  const resultado = calcularNivelRankeado(
    jogador.vitorias,
    jogador.derrotas
  );

  console.log(
    `${jogador.nome}: saldo de ${resultado.saldoVitorias}, nível ${resultado.nivel}`
  );
}
