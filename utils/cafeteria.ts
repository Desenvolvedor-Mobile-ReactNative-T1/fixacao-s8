export type ItemPedido = {
  nome: string;
  preco: number;
  quantidade: number;
};

// soma preço x quantidade de cada item
export function calcularTotal(itens: ItemPedido[]): number {
  return itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

// DEV10 = 10% de desconto; CAFE5 = R$ 5 a menos (nunca fica negativo); outro cupom = sem desconto
export function aplicarCupom(total: number, cupom: string): number {
  const codigo = cupom.trim().toUpperCase();
  if (codigo === 'DEV10') return total * 0.9;
  if (codigo === 'CAFE5') return Math.max(total - 5, 0);
  return total;
}

// 12.5 -> "R$ 12,50"
export function formatarPreco(valor: number): string {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
