function calcularNivelRankeado(vitorias, derrotas) {
  if (
    !Number.isInteger(vitorias) ||
    !Number.isInteger(derrotas) ||
    vitorias < 0 ||
    derrotas < 0
  ) {
    throw new Error("Vitórias e derrotas devem ser números inteiros e não negativos.");
  }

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

  return {
    saldoVitorias,
    nivel
  };
}

const resultado = calcularNivelRankeado(87, 25);

console.log(
  `O Herói tem de saldo de ${resultado.saldoVitorias} e está no nível de ${resultado.nivel}`
);
