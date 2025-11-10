import { Text, View } from "react-native";
import { colors } from "@/theme/colors";

interface SimpleChartProps {
  totalIncome: number;
  totalExpenses: number;
}

export function SimpleChart({ totalIncome, totalExpenses }: SimpleChartProps) {
  const maxAmount = Math.max(totalIncome, totalExpenses);
  const incomeBarHeight = maxAmount > 0 ? (totalIncome / maxAmount) * 80 : 0;
  const expenseBarHeight = maxAmount > 0 ? (totalExpenses / maxAmount) * 80 : 0;

  return (
    <View className="bg-darkGray m-4 p-5 rounded-xl border border-mediumGray">
      <Text className="text-white text-lg font-semibold mb-5">Resumo do Mês</Text>
      
      <View className="flex-row items-end h-25">
        <View className="flex-1 items-center">
          <View 
            className="bg-green w-8 rounded-t-lg"
            style={{ height: incomeBarHeight }}
          />
          <Text className="text-lightGray mt-2 text-xs">Receitas</Text>
        </View>

        <View className="flex-1 items-center">
          <View 
            className="bg-red w-8 rounded-t-lg"
            style={{ height: expenseBarHeight }}
          />
          <Text className="text-lightGray mt-2 text-xs">Despesas</Text>
        </View>
      </View>
    </View>
  );
}   