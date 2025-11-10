// hooks/useUser.ts
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserData {
  id: string;
  name: string;
  email: string;
  password: string;
  categories: string[];
  transactions: string[];
}

export function useUser() {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = async (userData: UserData) => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      await AsyncStorage.setItem('userId', userData.id);
      setUser(userData);
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  };

  const clearUser = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('userId');
      setUser(null);
    } catch (error) {
      console.error('Erro ao limpar usuário:', error);
    }
  };

  const getUserId = async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem('userId');
    } catch (error) {
      console.error('Erro ao buscar ID do usuário:', error);
      return null;
    }
  };

  return {
    user,
    isLoading,
    saveUser,
    clearUser,
    getUserId,
  };
}