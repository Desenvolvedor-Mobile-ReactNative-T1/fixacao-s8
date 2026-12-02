// 🦁 LEÕES · Pode votar?
// Regras (o que a função DEVERIA fazer):
//   menos de 16 ...... 'não vota'
//   16 e 17 anos ..... 'opcional'
//   18 a 69 anos ..... 'obrigatório'
//   70 ou mais ....... 'opcional'
// Tem 1 bug escondido! Ache ele escrevendo testes em __tests__/missao-leoes.test.ts
export function voto(idade: number) {
  if (idade < 16) return 'não vota';
  if (idade < 18) return 'opcional';
  if (idade > 70) return 'opcional';
  return 'obrigatório';
}
