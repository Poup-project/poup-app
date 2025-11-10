import { Text, View, TouchableOpacity, Animated, Alert, ScrollView, RefreshControl } from "react-native";
import { useState, useRef, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import TransactionComponent from "@/components/ui/transaction-component";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import TransactionModal from "@/components/ui/transaction-modal";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "expo-router";

// Schema de validação com Zod - PERMITE VALORES NEGATIVOS
const transactionSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  price: z.string().min(1, "Preço é obrigatório")
    .refine((val) => {
      const numericValue = parseFloat(val.replace(',', '.'));
      return !isNaN(numericValue) && numericValue !== 0;
    }, {
      message: "Preço deve ser um número válido (diferente de zero)",
    }),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

interface ApiTransaction {
  id: string;
  title: string;
  price: number;
  userId?: string;
}

type ValidIonicon = "swap-horizontal" | "card" | "fast-food" | "home" | "game-controller" | "cart" | "car" | "cash" | "receipt" | "wallet" | "restaurant" | "trending-up" | "trending-down";

export default function TransactionScreen() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<ApiTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;
  
  const { user, getUserId } = useUser();
  const router = useRouter();

  const colors = {
    yellow: '#F2CD13',
    dark: '#0A0A0A',
    darkGray: '#1A1A1A',
    mediumGray: '#2A2A2A',
    lightGray: '#E5E5E5',
    white: '#FFFFFF',
    error: '#EF4444'
  };

  const methods = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
  });

  // Buscar TODAS as transações da API (sem filtro)
  const fetchTransactions = async () => {
    try {
      const userId = await getUserId();
      
      if (!userId) {
        Alert.alert("Erro", "Usuário não identificado. Faça login novamente.");
        router.replace('/(auth)/login-screen');
        return;
      }

      console.log('📡 Buscando TODAS as transações...');
      const response = await axios.get('https://projeto-extenssao.onrender.com/transaction');
      
      console.log('✅ Transações recebidas:', response.data.length);
      
      // Mostra TODAS as transações sem filtrar
      setTransactions(response.data || []);
      
    } catch (error: any) {
      console.error('❌ Erro ao buscar transações:', error);
      Alert.alert(
        "Erro", 
        "Não foi possível carregar as transações",
        [{ text: "Tentar Novamente", onPress: fetchTransactions }]
      );
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      const userId = await getUserId();
      if (!userId) {
        Alert.alert("Atenção", "Você precisa fazer login primeiro");
        router.replace('/(auth)/login-screen');
      }
    };
    
    checkUser();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  const toggleMenu = () => {
    if (isMenuOpen) {
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setIsMenuOpen(false));
    } else {
      setIsMenuOpen(true);
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  // Submit para criar nova transação
  const onSubmit = async (data: TransactionFormData) => {
    try {
      setIsLoading(true);
      
      const userId = await getUserId();
      
      if (!userId) {
        Alert.alert("Erro", "Usuário não identificado. Faça login novamente.");
        router.replace('/(auth)/login-screen');
        return;
      }

      const priceValue = parseFloat(data.price.replace(',', '.'));
      
      const transactionData = {
        title: data.title,
        price: priceValue,
        categoryId: "61325ae8-23ca-4c4f-b0b1-2003141d55df",
        userId: userId
      };

      console.log('📤 Criando nova transação:', transactionData);

      await axios.post('https://projeto-extenssao.onrender.com/transaction', transactionData);
      
      Alert.alert("Sucesso", "Transação registrada!");
      methods.reset();
      setIsTransactionModalOpen(false);
      
      // Recarregar a lista após adicionar
      await fetchTransactions();
    } catch (error: any) {
      console.error('❌ Erro ao criar transação:', error);
      Alert.alert("Erro", "Não foi possível registrar a transação");
    } finally {
      setIsLoading(false);
    }
  };

  const getTransactionIcon = (title: string): ValidIonicon => {
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes('pix') || lowerTitle.includes('transferência')) return 'swap-horizontal';
    if (lowerTitle.includes('salário') || lowerTitle.includes('salario') || lowerTitle.includes('pagamento')) return 'card';
    if (lowerTitle.includes('comida') || lowerTitle.includes('restaurante') || lowerTitle.includes('lanche')) return 'fast-food';
    if (lowerTitle.includes('luz') || lowerTitle.includes('água') || lowerTitle.includes('conta') || lowerTitle.includes('aluguel')) return 'home';
    if (lowerTitle.includes('game') || lowerTitle.includes('jogo') || lowerTitle.includes('entretenimento')) return 'game-controller';
    if (lowerTitle.includes('mercado') || lowerTitle.includes('supermercado') || lowerTitle.includes('compra')) return 'cart';
    if (lowerTitle.includes('transporte') || lowerTitle.includes('uber') || lowerTitle.includes('gasolina') || lowerTitle.includes('ônibus')) return 'car';
    
    return 'cash';
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(Math.abs(price));
  };

  // Calcular saldo total de TODAS as transações
  const calculateTotal = () => {
    return transactions.reduce((total, transaction) => total + transaction.price, 0);
  };

  const handleLogout = async () => {
    const { clearUser } = useUser();
    await clearUser();
    router.replace('/');
  };

  const menuOptions = [
    { 
      icon: "add-circle" as const, 
      label: "Nova Transação", 
      action: () => {
        setIsTransactionModalOpen(true);
        toggleMenu();
      }
    },
    { 
      icon: "refresh" as const, 
      label: "Atualizar", 
      action: async () => {
        await fetchTransactions();
        toggleMenu();
      }
    },
    { 
      icon: "log-out" as const, 
      label: "Sair", 
      action: () => {
        handleLogout();
        toggleMenu();
      }
    },
  ];

  const totalBalance = calculateTotal();

  return (
    <FormProvider {...methods}>
      <View style={{ flex: 1, backgroundColor: colors.dark }}>
        {/* Header com Saldo */}
        <View style={{ 
          backgroundColor: colors.darkGray, 
          paddingTop: 60, 
          paddingBottom: 20, 
          paddingHorizontal: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.mediumGray
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ color: colors.white, fontSize: 28, fontWeight: '300', letterSpacing: 1 }}>
              Transações
            </Text>
            <TouchableOpacity onPress={handleLogout}>
              <Ionicons name="log-out" size={24} color={colors.yellow} />
            </TouchableOpacity>
          </View>
          
          <Text style={{ 
            color: colors.yellow, 
            textAlign: 'center', 
            fontSize: 24, 
            fontWeight: '600',
            marginBottom: 8
          }}>
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            }).format(totalBalance)}
          </Text>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: colors.lightGray, fontSize: 14, opacity: 0.7 }}>
              {transactions.length} transação{transactions.length !== 1 ? 's' : ''}
            </Text>
            <Text style={{ color: colors.lightGray, fontSize: 14, opacity: 0.7 }}>
              {user?.name || 'Usuário'}
            </Text>
          </View>
        </View>

        {/* Lista de Transações */}
        <ScrollView 
          style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 16 }}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh}
              tintColor={colors.yellow}
              colors={[colors.yellow]}
            />
          }
        >
          {transactions.length === 0 ? (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 80 }}>
              <Ionicons name="receipt-outline" size={64} color={colors.mediumGray} />
              <Text style={{ color: colors.mediumGray, fontSize: 18, marginTop: 16, textAlign: 'center' }}>
                Nenhuma transação encontrada
              </Text>
              <Text style={{ color: colors.mediumGray, fontSize: 14, marginTop: 8, textAlign: 'center' }}>
                Toque no + para criar a primeira transação
              </Text>
              <TouchableOpacity 
                style={{ 
                  marginTop: 16, 
                  padding: 12, 
                  backgroundColor: colors.yellow, 
                  borderRadius: 8 
                }}
                onPress={() => setIsTransactionModalOpen(true)}
              >
                <Text style={{ color: colors.dark, fontWeight: '600' }}>Criar Primeira Transação</Text>
              </TouchableOpacity>
            </View>
          ) : (
            transactions.map((transaction) => (
              <TransactionComponent 
                key={transaction.id}
                iconName={getTransactionIcon(transaction.title)}
                price={formatPrice(transaction.price)}
                title={transaction.title}
                description={`ID: ${transaction.id.slice(0, 8)}...`}
                isNegative={transaction.price < 0}
              />
            ))
          )}
          
          <View style={{ height: 80 }} />
        </ScrollView>

        {/* Overlay e Menu */}
        {isMenuOpen && (
          <TouchableOpacity
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              backgroundColor: 'black', 
              opacity: 0.4 
            }}
            onPress={toggleMenu}
            activeOpacity={1}
          />
        )}

        {isMenuOpen && (
          <View style={{ position: 'absolute', bottom: 100, right: 24, zIndex: 10 }}>
            {menuOptions.map((option, index) => (
              <Animated.View
                key={option.label}
                style={{
                  transform: [{ scale: scaleAnim }],
                  opacity: scaleAnim,
                }}
              >
                <TouchableOpacity
                  style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    backgroundColor: colors.darkGray, 
                    marginBottom: 8, 
                    padding: 12, 
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colors.mediumGray
                  }}
                  onPress={option.action}
                >
                  <Ionicons name={option.icon} size={20} color={colors.yellow} style={{ marginRight: 8 }} />
                  <Text style={{ color: colors.white, fontWeight: '500' }}>{option.label}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        )}

        <TransactionModal
          visible={isTransactionModalOpen}
          onClose={() => setIsTransactionModalOpen(false)}
          onSubmit={methods.handleSubmit(onSubmit)}
          isLoading={isLoading}
        />

        <TouchableOpacity
          style={{ 
            position: 'absolute', 
            bottom: 24, 
            right: 24, 
            backgroundColor: colors.yellow, 
            width: 64, 
            height: 64, 
            borderRadius: 32, 
            alignItems: 'center', 
            justifyContent: 'center',
            shadowColor: colors.yellow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
            zIndex: 20
          }}
          onPress={toggleMenu}
        >
          <Ionicons name={isMenuOpen ? "close" : "add"} size={30} color={colors.dark} />
        </TouchableOpacity>
      </View>
    </FormProvider>
  );
}