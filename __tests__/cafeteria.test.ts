// Teste de FUNÇÃO (Jest puro). Rode com: npm test
import { aplicarCupom, calcularTotal, formatarPreco } from '../utils/cafeteria';

describe('calcularTotal', () => {
  test('soma preço x quantidade de cada item', () => {
    // PREPARA
    const itens = [
      { nome: 'Espresso', preco: 6, quantidade: 2 },
      { nome: 'Pão de queijo', preco: 5, quantidade: 1 },
    ];
    // AGE
    const total = calcularTotal(itens);
    // CONFERE
    expect(total).toBe(17);
  });

  test('borda: carrinho vazio custa zero', () => {
    expect(calcularTotal([])).toBe(0);
  });
});

describe('aplicarCupom', () => {
  test('DEV10 dá 10% de desconto', () => {
    expect(aplicarCupom(50, 'DEV10')).toBe(45);
  });

  test('caminho triste: cupom inválido não dá desconto', () => {
    expect(aplicarCupom(20, 'GRATIS')).toBe(20);
  });
});

describe('formatarPreco', () => {
  test('usa vírgula e duas casas', () => {
    expect(formatarPreco(12.5)).toBe('R$ 12,50');
  });
});
