import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function IdeaChat() {
  const { id } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Idea Chat Screen: {id}</Text>
    </View>
  );
}
