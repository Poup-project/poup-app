// app/(auth)/register.tsx
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// Schema de validação
const registerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface UserResponse {
  id: string;
  name: string;
  email: string;
  password: string;
  categories: string[];
  transactions: string[];
}

export default function RegisterScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  // Salvar usuário no AsyncStorage
  const saveUserData = async (userData: UserResponse) => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      await AsyncStorage.setItem('userId', userData.id);
      console.log('Usuário salvo com ID:', userData.id);
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  };

  // Função de registro
  const handleRegister = async (data: RegisterFormData) => {
    try {
      setIsLoading(true);
      
      const userData = {
        name: data.name,
        email: data.email,
        password: data.password,
      };

      const response = await fetch('https://projeto-extenssao.onrender.com/client', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Erro no cadastro');
      }

      const userResponse: UserResponse = await response.json();
      
      // Salvar dados do usuário
      await saveUserData(userResponse);
      
      Alert.alert(
        "Sucesso!", 
        "Conta criada com sucesso!",
        [
          {
            text: "OK",
            onPress: () => router.replace('/(app)/home-screen')
          }
        ]
      );
      
    } catch (error) {
      console.error('Erro no cadastro:', error);
      Alert.alert("Erro", "Não foi possível criar a conta. Tente novamente.");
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
            Criar Conta
          </Text>
          <Text className="text-gray-400 text-center mt-2 text-base">
            Cadastre-se para começar
          </Text>
        </View>

        {/* Formulário */}
        <View className="flex-1 px-6 py-8">
          <View className="space-y-6">
            {/* Campo Nome */}
            <View>
              <Text className="text-gray-300 font-medium mb-2 text-base">Nome Completo</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className={`border-2 rounded-xl p-4 text-white bg-gray-900 text-base ${
                      errors.name ? 'border-red-500' : 'border-gray-700'
                    }`}
                    placeholder="Seu nome completo"
                    placeholderTextColor="#6B7280"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                )}
              />
              {errors.name && (
                <Text className="text-red-500 text-sm mt-1">{errors.name.message}</Text>
              )}
            </View>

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
                      placeholder="Mínimo 6 caracteres"
                      placeholderTextColor="#6B7280"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!showPassword}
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

            {/* Botão de Registro */}
            <TouchableOpacity
              className={`bg-[#F2CD13] rounded-xl p-4 mt-6 shadow-lg shadow-[#F2CD13]/30 ${
                isLoading ? 'opacity-70' : ''
              }`}
              onPress={handleSubmit(handleRegister)}
              disabled={isLoading}
            >
              <View className="flex-row items-center justify-center">
                {isLoading ? (
                  <>
                    <Ionicons name="refresh" size={20} color="black" className="mr-2" />
                    <Text className="text-black font-semibold text-lg">Cadastrando...</Text>
                  </>
                ) : (
                  <Text className="text-black font-semibold text-lg">Criar Conta</Text>
                )}
              </View>
            </TouchableOpacity>

            {/* Link para Login */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-400 text-base">Já tem uma conta? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-[#F2CD13] font-semibold text-base">Fazer Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}