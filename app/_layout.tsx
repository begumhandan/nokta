import { Stack } from 'expo-router';
import { useIdeaStore } from '../src/features/idea/store';
import { useEffect } from 'react';

export default function RootLayout() {
  const { loadIdeas } = useIdeaStore();

  useEffect(() => {
    loadIdeas();
  }, [loadIdeas]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Idea List' }} />
      <Stack.Screen name="idea/[id]" options={{ presentation: 'card' }} />
      <Stack.Screen name="idea/spec/[id]" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
