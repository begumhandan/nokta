import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function IdeaSpec() {
  const { id } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Idea Spec Screen: {id}</Text>
    </View>
  );
}
