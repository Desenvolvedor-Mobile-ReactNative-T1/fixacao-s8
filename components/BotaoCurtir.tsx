import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = { inicial?: number };

export default function BotaoCurtir({ inicial = 0 }: Props) {
  const [curtidas, setCurtidas] = useState(inicial);
  const texto = curtidas === 1 ? '1 curtida' : `${curtidas} curtidas`;

  return (
    <View style={styles.caixa}>
      <Text style={styles.contador}>❤️ {texto}</Text>
      <Pressable accessibilityRole="button" style={styles.botao} onPress={() => setCurtidas(curtidas + 1)}>
        <Text style={styles.textoBotao}>Curtir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 16 },
  contador: { fontSize: 16 },
  botao: { backgroundColor: '#4D7C2A', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
