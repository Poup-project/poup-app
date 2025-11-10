// components/ui/transaction-component.tsx
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Defina os ícones válidos que você vai usar
type ValidIconName = "swap-horizontal" | "card" | "fast-food" | "home" | "game-controller" | "cart" | "car" | "cash" | "receipt" | "wallet" | "restaurant" | "trending-up" | "trending-down";

export interface TransactionComponentProps {
  iconName: ValidIconName;
  price: string;
  title: string;
  description: string;
  onPress?: () => void;
  isNegative?: boolean;
}

export default function TransactionComponent({
  iconName,
  price,
  title,
  description,
  onPress,
  isNegative = false
}: TransactionComponentProps) {
  
  // Cores do tema
  const colors = {
    yellow: '#F2CD13',
    dark: '#0A0A0A',
    darkGray: '#1A1A1A',
    mediumGray: '#2A2A2A',
    lightGray: '#E5E5E5',
    white: '#FFFFFF'
  };

  const amountColor = isNegative ? "#EF4444" : colors.yellow;
  const statusColor = isNegative ? "#EF4444" : colors.yellow;
  const statusText = isNegative ? "Despesa" : "Receita";
  const iconBgColor = isNegative ? "#1F1F1F" : "#1F1F1F";
  const iconColor = isNegative ? "#EF4444" : colors.yellow;

  return (
    <TouchableOpacity 
      style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: colors.darkGray, 
        padding: 16, 
        marginBottom: 12, 
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.mediumGray
      }}
      onPress={onPress}
    >
      <View style={{ 
        backgroundColor: iconBgColor, 
        width: 48, 
        height: 48, 
        borderRadius: 24, 
        alignItems: 'center', 
        justifyContent: 'center',
        marginRight: 16
      }}>
        <Ionicons name={iconName} size={20} color={iconColor} />
      </View>
      
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.white, fontSize: 16, fontWeight: '600' }}>{title}</Text>
        <Text style={{ color: colors.lightGray, fontSize: 12, opacity: 0.7 }}>{description}</Text>
      </View>
      
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ color: amountColor, fontSize: 16, fontWeight: 'bold' }}>
          {isNegative ? '-' : ''}{price}
        </Text>
        <Text style={{ color: statusColor, fontSize: 10, fontWeight: '500', marginTop: 2 }}>
          {statusText}
        </Text>
      </View>
    </TouchableOpacity>
  );
}