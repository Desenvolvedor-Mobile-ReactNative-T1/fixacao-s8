# Fixação · Semana 08 · Testes 🧪

Projeto da semana de **testes automatizados** do Módulo 2 (Desenvolvedor Mobile React Native).
Ele já vem com **Expo + Jest + React Native Testing Library** configurados. Você só precisa instalar e começar a testar.

## 🚀 Começando

```bash
git clone https://github.com/Desenvolvedor-Mobile-ReactNative-T1/fixacao-s8.git
cd fixacao-s8
npm install
npm test
```

Se aparecer **Tests: 15 passed**, está tudo certo! ✅

## 📋 Comandos

| Comando | O que faz |
|---|---|
| `npm test` | roda todos os testes |
| `npm test -- raposas` | roda só os testes que têm "raposas" no nome do arquivo |
| `npm run test:watch` | roda de novo a cada arquivo salvo |
| `npm run test:cobertura` | mostra quanto do código está testado |
| `npm start` | abre o app no Expo |

## 📁 O que tem aqui

```
app/            telas do app (Expo Router)
components/     BotaoCurtir.tsx
utils/          cafeteria.ts (funções da Cafeteria do Dev)
missoes/        as funções da dinâmica Caçadores de Bugs (uma por equipe)
__tests__/      todos os testes
```

## 📚 Exemplos para consultar

**Teste de função** (`__tests__/cafeteria.test.ts`): prepara, age e confere.

```ts
test('soma preço x quantidade de cada item', () => {
  const itens = [{ nome: 'Espresso', preco: 6, quantidade: 2 }]; // PREPARA
  const total = calcularTotal(itens);                             // AGE
  expect(total).toBe(12);                                         // CONFERE
});
```

**Teste de componente** (`__tests__/BotaoCurtir.test.tsx`): desenha, toca e confere. Na RNTL 14, `render` e `fireEvent` usam `await`.

```tsx
test('um toque vira 1 curtida', async () => {
  await render(<BotaoCurtir />);
  await fireEvent.press(screen.getByText('Curtir'));
  expect(screen.getByText('❤️ 1 curtida')).toBeOnTheScreen();
});
```

## 🐞 Dinâmica: Caçadores de Bugs

Cada equipe recebe uma função com **1 bug escondido** e um arquivo de teste com **2 testes prontos**. Os 2 testes passam... mas o bug está lá! 🕵️

| Equipe | Função (com o bug) | Seus testes |
|---|---|---|
| 🦊 Raposas | `missoes/missao-raposas.ts` | `__tests__/missao-raposas.test.ts` |
| 🐼 Pandas | `missoes/missao-pandas.ts` | `__tests__/missao-pandas.test.ts` |
| 🦁 Leões | `missoes/missao-leoes.ts` | `__tests__/missao-leoes.test.ts` |
| 🐙 Polvos | `missoes/missao-polvos.ts` | `__tests__/missao-polvos.test.ts` |

### Passo a passo

1. Rode os testes da sua equipe: `npm test -- raposas` (ou `pandas`, `leoes`, `polvos`). Os 2 prontos ficam ✅.
2. Leia as **regras** no comentário do topo da função.
3. Escreva **pelo menos 4 testes novos**, um para cada limite da regra, embaixo do comentário `✍️ escreva os próximos testes aqui`.
4. Um teste ficou 🔴? **Achou o bug!** Mande o print do terminal no chat.
5. **Conserte** a função até tudo ficar 🟢 e mande o print de novo.

### 🏆 Pontos

- 🔴 Achou o bug: **+2 pontos** (a primeira equipe ganha **+1**)
- 🟢 Consertou: **+1 ponto**

> 💡 **Dica:** o bug mora na **borda**, no número exato do limite. Se a regra diz "5 ou mais", teste o 4 **e** o 5.
