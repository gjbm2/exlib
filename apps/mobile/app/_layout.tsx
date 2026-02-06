import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#e2e2e2',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#16213e' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'ExLib' }} />
        <Stack.Screen
          name="scan"
          options={{
            title: 'Scan Shelf',
            presentation: 'fullScreenModal',
            headerShown: false,
          }}
        />
        <Stack.Screen name="results" options={{ title: 'Scan Results' }} />
        <Stack.Screen name="library" options={{ title: 'My Library' }} />
      </Stack>
    </>
  );
}
