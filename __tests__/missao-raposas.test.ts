// 🦊 RAPOSAS · Missão: os 2 primeiros testes já estão prontos (e passam).
// Escreva os próximos embaixo, um para cada regra. Quando um ficar 🔴, achou o bug!
// Rode só os da sua equipe: npm test -- raposas
import { descontoCafe } from '../missoes/missao-raposas';

describe('descontoCafe', () => {
  test('2 cafés: sem desconto', () => {
    expect(descontoCafe(2)).toBe(0);
  });

  test('12 cafés: 20%', () => {
    expect(descontoCafe(12)).toBe(0.2);
  });

  // ✍️ escreva os próximos testes aqui
});
