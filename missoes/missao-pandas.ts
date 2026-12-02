// 🐼 PANDAS · A nota vira conceito
// Regras (o que a função DEVERIA fazer):
//   9 ou mais ...... 'A'
//   7 ou mais ...... 'B'
//   5 ou mais ...... 'C'
//   abaixo de 5 .... 'D'
// Tem 1 bug escondido! Ache ele escrevendo testes em __tests__/missao-pandas.test.ts
export function conceito(nota: number) {
  if (nota > 9) return 'A';
  if (nota >= 7) return 'B';
  if (nota >= 5) return 'C';
  return 'D';
}
