import { Text, View } from "react-native";

interface FinancialTipProps {
  balance: number;
}

export function FinancialTip({ balance }: FinancialTipProps) {
  const tip = balance >= 0 
    ? "Parabéns! Seu saldo está positivo. Considere investir uma parte para fazer seu dinheiro trabalhar para você."
    : "Que tal revisar suas despesas? Identifique gastos não essenciais que podem ser reduzidos.";

  return (
    <View className="bg-darkGray m-4 p-5 rounded-xl border border-mediumGray">
      <Text className="text-white text-lg font-semibold mb-3">💡 Dica do Dia</Text>
      <Text className="text-lightGray leading-5">{tip}</Text>
    </View>
  );
}