// 🦊 RAPOSAS · O desconto do café
// Regras (o que a função DEVERIA fazer):
//   1 a 4 cafés ....... 0     (sem desconto)
//   5 a 9 cafés ....... 0.1   (10%)
//   10 ou mais ........ 0.2   (20%)
// Tem 1 bug escondido! Ache ele escrevendo testes em __tests__/missao-raposas.test.ts
export function descontoCafe(qtd: number) {
  if (qtd >= 10) return 0.2;
  if (qtd > 5) return 0.1;
  return 0;
}
