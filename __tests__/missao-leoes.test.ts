// 🦁 LEÕES · Missão: os 2 primeiros testes já estão prontos (e passam).
// Escreva os próximos embaixo, um para cada regra. Quando um ficar 🔴, achou o bug!
// Rode só os da sua equipe: npm test -- leoes
import { voto } from '../missoes/missao-leoes';

describe('voto', () => {
  test('15 anos não vota', () => {
    expect(voto(15)).toBe('não vota');
  });

  test('30 anos é obrigatório', () => {
    expect(voto(30)).toBe('obrigatório');
  });

  // ✍️ escreva os próximos testes aqui
});
