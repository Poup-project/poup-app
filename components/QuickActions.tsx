import { Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface QuickActionsProps {
  onNewTransaction: () => void;
  onViewAll: () => void;
}

export function QuickActions({ onNewTransaction, onViewAll }: QuickActionsProps) {
  return (
    <View className="px-4 mb-5">
      <Text className="text-white text-lg font-semibold mb-3">Ações Rápidas</Text>
      <View className="flex-row justify-between">
        <TouchableOpacity 
          className="bg-yellow p-4 rounded-xl flex-1 mr-2 items-center"
          onPress={onNewTransaction}
        >
          <Ionicons name="add-circle" size={24} color="#0A0A0A" />
          <Text className="text-dark mt-2 font-semibold">Nova Transação</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-darkGray p-4 rounded-xl flex-1 ml-2 items-center border border-mediumGray"
          onPress={onViewAll}
        >
          <Ionicons name="list" size={24} color="#F2CD13" />
          <Text className="text-white mt-2 font-semibold">Ver Todas</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}