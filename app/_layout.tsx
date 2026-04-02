import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Idea List" }} />
      <Stack.Screen name="idea/[id]" options={{ title: "Refinement" }} />
      <Stack.Screen name="idea/spec/[id]" options={{ title: "Idea Spec Card" }} />
    </Stack>
  );
}
