// Teste de COMPONENTE (React Native Testing Library). Na RNTL 14, render e fireEvent usam await.
import { fireEvent, render, screen } from '@testing-library/react-native';
import BotaoCurtir from '../components/BotaoCurtir';

test('começa com 0 curtidas', async () => {
  await render(<BotaoCurtir />);
  expect(screen.getByText('❤️ 0 curtidas')).toBeOnTheScreen();
});

test('um toque vira 1 curtida (singular)', async () => {
  await render(<BotaoCurtir />);
  await fireEvent.press(screen.getByText('Curtir'));
  expect(screen.getByText('❤️ 1 curtida')).toBeOnTheScreen();
});
