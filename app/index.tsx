import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import BotaoCurtir from '../components/BotaoCurtir';
import { aplicarCupom, calcularTotal, formatarPreco } from '../utils/cafeteria';

const pedido = [
  { nome: 'Espresso', preco: 6, quantidade: 2 },
  { nome: 'Pão de queijo', preco: 5, quantidade: 1 },
];

export default function Home() {
  const total = calcularTotal(pedido);

  return (
    <View style={styles.tela}>
      <Stack.Screen options={{ title: 'Cafeteria do Dev ☕' }} />
      <Text style={styles.titulo}>Seu pedido</Text>
      {pedido.map((item) => (
        <Text key={item.nome} style={styles.item}>
          {item.quantidade}x {item.nome} · {formatarPreco(item.preco)}
        </Text>
      ))}
      <Text style={styles.total}>Total: {formatarPreco(total)}</Text>
      <Text style={styles.item}>Com o cupom DEV10: {formatarPreco(aplicarCupom(total, 'DEV10'))}</Text>
      <BotaoCurtir />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 24, gap: 8, backgroundColor: '#F6F8F3' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  item: { fontSize: 16 },
  total: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
});
