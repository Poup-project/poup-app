import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function LoadingScreen() {
  return (
    <View className="flex-1 bg-dark justify-center items-center">
      <Ionicons name="wallet" size={64} color="#F2CD13" />
      <Text className="text-white mt-4">Carregando...</Text>
    </View>
  );
}