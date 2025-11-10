import { Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";

interface HeaderProps {
  userName: string;
  onLogout: () => void;
  balance: number;
}

export function Header({ userName, onLogout, balance }: HeaderProps) {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <View className="bg-darkGray pt-15 pb-5 px-4 border-b border-mediumGray">
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-lightGray text-base opacity-80">Olá,</Text>
          <Text className="text-white text-2xl font-light">
            {userName}
          </Text>
        </View>
        <TouchableOpacity onPress={onLogout}>
          <Ionicons name="log-out" size={24} color={colors.yellow} />
        </TouchableOpacity>
      </View>

      <View className="items-center mt-2">
        <Text className="text-lightGray text-base opacity-80">Saldo Total</Text>
        <Text className={`${balance >= 0 ? 'text-yellow' : 'text-red'} text-3xl font-bold mt-1`}>
          {formatPrice(balance)}
        </Text>
      </View>
    </View>
  );
}