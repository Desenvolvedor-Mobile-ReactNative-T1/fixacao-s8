// 🐙 POLVOS · Missão: os 2 primeiros testes já estão prontos (e passam).
// Escreva os próximos embaixo, um para cada regra. Quando um ficar 🔴, achou o bug!
// Rode só os da sua equipe: npm test -- polvos
import { frete } from '../missoes/missao-polvos';

describe('frete', () => {
  test('carrinho vazio: frete 0', () => {
    expect(frete(0)).toBe(0);
  });

  test('R$ 40: frete 15', () => {
    expect(frete(40)).toBe(15);
  });

  // ✍️ escreva os próximos testes aqui
});
