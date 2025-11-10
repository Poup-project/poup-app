// app/(auth)/login.tsx
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// Schema de validação para login
const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

// Tipo da resposta da API
interface UserResponse {
  id: string;
  name: string;
  email: string;
  password: string;
  categories: string[];
  transactions: string[];
}

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Salvar usuário no AsyncStorage
  const saveUserData = async (userData: UserResponse) => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      await AsyncStorage.setItem('userId', userData.id);
      console.log('Usuário logado com ID:', userData.id);
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  };

  // Função de login
  const handleLogin = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      
      const loginData = {
        email: data.email,
        password: data.password,
      };

      const response = await fetch('https://projeto-extenssao.onrender.com/client/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro no login');
      }

      const userResponse: UserResponse = await response.json();
      
      // Salvar dados do usuário
      await saveUserData(userResponse);
      
      Alert.alert(
        "Sucesso!", 
        "Login realizado com sucesso!",
        [
          {
            text: "OK",
            onPress: () => router.replace('/(app)/home-screen')
          }
        ]
      );
      
    } catch (error: any) {
      console.error('Erro no login:', error);
      Alert.alert("Erro", error.message || "Não foi possível fazer login. Verifique suas credenciais.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-black"
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="bg-gray-900 pt-16 pb-8 px-6 border-b border-gray-800">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="absolute top-16 left-6 z-10"
          >
            <Ionicons name="arrow-back" size={24} color="#F2CD13" />
          </TouchableOpacity>
          <Text className="text-white text-3xl font-light text-center mt-4 tracking-wide">
            Login
          </Text>
          <Text className="text-gray-400 text-center mt-2 text-base">
            Entre na sua conta
          </Text>
        </View>

        {/* Formulário */}
        <View className="flex-1 px-6 py-8">
          <View className="space-y-6">
            {/* Campo Email */}
            <View>
              <Text className="text-gray-300 font-medium mb-2 text-base">Email</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className={`border-2 rounded-xl p-4 text-white bg-gray-900 text-base ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    }`}
                    placeholder="seu@email.com"
                    placeholderTextColor="#6B7280"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                  />
                )}
              />
              {errors.email && (
                <Text className="text-red-500 text-sm mt-1">{errors.email.message}</Text>
              )}
            </View>

            {/* Campo Senha */}
            <View>
              <Text className="text-gray-300 font-medium mb-2 text-base">Senha</Text>
              <View className="relative">
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className={`border-2 rounded-xl p-4 text-white bg-gray-900 text-base pr-12 ${
                        errors.password ? 'border-red-500' : 'border-gray-700'
                      }`}
                      placeholder="Sua senha"
                      placeholderTextColor="#6B7280"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!showPassword}
                      autoComplete="password"
                    />
                  )}
                />
                <TouchableOpacity
                  className="absolute right-4 top-4"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off" : "eye"} 
                    size={20} 
                    color="#6B7280" 
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text className="text-red-500 text-sm mt-1">{errors.password.message}</Text>
              )}
            </View>

            {/* Botão de Login */}
            <TouchableOpacity
              className={`bg-[#F2CD13] rounded-xl p-4 mt-6 shadow-lg shadow-[#F2CD13]/30 ${
                isLoading ? 'opacity-70' : ''
              }`}
              onPress={handleSubmit(handleLogin)}
              disabled={isLoading}
            >
              <View className="flex-row items-center justify-center">
                {isLoading ? (
                  <>
                    <Ionicons name="refresh" size={20} color="black" className="mr-2" />
                    <Text className="text-black font-semibold text-lg">Entrando...</Text>
                  </>
                ) : (
                  <Text className="text-black font-semibold text-lg">Fazer Login</Text>
                )}
              </View>
            </TouchableOpacity>

            {/* Link para Registro */}
            <View className="flex-row justify-center mt-12">
              <Text className="text-gray-400 text-base">Não tem uma conta? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/register-screen')}>
                <Text className="text-[#F2CD13] font-semibold text-base">Criar Conta</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}