import { Text, View, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      {/* Conteúdo Principal */}
      <View className="flex-1 justify-center items-center px-8">
        
        {/* Logo com Imagem Local */}
        <View className="bg-gray-900 w-32 h-32 rounded-full items-center justify-center mb-10 border-2 border-[#F2CD13]">
          <Image 
            source={require('@/assets/images/icon.png')}
            className="w-20 h-20"
            resizeMode="contain"
          />
        </View>

        {/* Textos */}
        <Text className="text-4xl font-light text-white text-center mb-3 tracking-wide">
          Poup
        </Text>
        
        <Text className="text-base text-gray-300 text-center mb-16 font-light opacity-70">
          Controlar seu dinheiro nunnca foi tão fácil!
        </Text>

        {/* Botões */}
        <View className="w-full gap-4">
          <TouchableOpacity
            className="bg-[#F2CD13] rounded-xl py-5 shadow-lg shadow-[#F2CD13]/30"
            onPress={() => router.push('/(auth)/login-screen')}
          >
            <Text className="text-black text-center text-base font-semibold">
              Fazer Login
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-transparent rounded-xl py-5 border border-gray-700"
            onPress={() => router.push('/(auth)/register-screen')}
          >
            <Text className="text-white text-center text-base font-normal">
              Criar Conta
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recursos */}
        <View className="flex-row justify-center mt-16 gap-8">
          <View className="items-center">
            <Ionicons name="checkmark-circle" size={20} color="#F2CD13" />
            <Text className="text-gray-400 text-xs mt-2 opacity-70">Simples</Text>
          </View>
          
          <View className="items-center">
            <Ionicons name="lock-closed" size={20} color="#F2CD13" />
            <Text className="text-gray-400 text-xs mt-2 opacity-70">Seguro</Text>
          </View>
          
          <View className="items-center">
            <Ionicons name="flash" size={20} color="#F2CD13" />
            <Text className="text-gray-400 text-xs mt-2 opacity-70">Rápido</Text>
          </View>
        </View>
      </View>

      {/* Rodapé */}
      <View className="pb-8 px-8">
        <Text className="text-gray-600 text-center text-xs">
          Ao continuar, você concorda com nossos termos
        </Text>
      </View>
    </View>
  );
}