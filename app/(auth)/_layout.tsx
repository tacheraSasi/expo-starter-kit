
import { Stack } from 'expo-router';
import { useCurrentTheme } from '@/context/CentralTheme';

export default function AuthLayout() {
  // Keep the status bar in sync with the app theme, not the OS trait:
  // native-stack screens own `preferredStatusBarStyle`, so an explicitly
  // themed app (e.g. Dark while the system is light) would otherwise render
  // dark status-bar content on the dark background.
  const theme = useCurrentTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        statusBarStyle: theme.statusBarStyle,
      }}
    />
  );
}
