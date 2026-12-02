// 🐙 POLVOS · O frete da loja
// Regras (o que a função DEVERIA fazer):
//   carrinho de R$ 0 ......... frete 0
//   abaixo de R$ 100 ......... frete 15
//   R$ 100 ou mais ........... frete 0 (grátis)
// Tem 1 bug escondido! Ache ele escrevendo testes em __tests__/missao-polvos.test.ts
export function frete(total: number) {
  if (total === 0) return 0;
  if (total > 100) return 0;
  return 15;
}
