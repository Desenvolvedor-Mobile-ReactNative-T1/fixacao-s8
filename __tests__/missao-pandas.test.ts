// 🐼 PANDAS · Missão: os 2 primeiros testes já estão prontos (e passam).
// Escreva os próximos embaixo, um para cada regra. Quando um ficar 🔴, achou o bug!
// Rode só os da sua equipe: npm test -- pandas
import { conceito } from '../missoes/missao-pandas';

describe('conceito', () => {
  test('nota 10 é A', () => {
    expect(conceito(10)).toBe('A');
  });

  test('nota 3 é D', () => {
    expect(conceito(3)).toBe('D');
  });

  // ✍️ escreva os próximos testes aqui
});
