// components/ui/transaction-modal.tsx
import { Modal, View, Text, TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFormContext } from "react-hook-form";

interface TransactionModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function TransactionModal({ 
  visible, 
  onClose, 
  onSubmit, 
  isLoading 
}: TransactionModalProps) {
  const { 
    setValue, 
    watch, 
    formState: { errors } 
  } = useFormContext();
  
  // Cores do tema
  const colors = {
    yellow: '#F2CD13',
    dark: '#0A0A0A',
    darkGray: '#1A1A1A',
    mediumGray: '#2A2A2A',
    lightGray: '#E5E5E5',
    white: '#FFFFFF',
    error: '#EF4444'
  };

  const title = watch("title");
  const price = watch("price");

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.8)' }}>
        <View style={{ 
          backgroundColor: colors.darkGray, 
          borderRadius: 16, 
          padding: 24, 
          width: '90%', 
          maxWidth: 400,
          borderWidth: 1,
          borderColor: colors.mediumGray
        }}>
          {/* Header */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ color: colors.white, fontSize: 20, fontWeight: '600' }}>Nova Transação</Text>
            <TouchableOpacity onPress={onClose} style={{ padding: 4 }}>
              <Ionicons name="close" size={24} color={colors.lightGray} />
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ color: colors.lightGray, fontWeight: '500', marginBottom: 8 }}>Título</Text>
              <TextInput
                style={{ 
                  borderWidth: 2, 
                  borderRadius: 8, 
                  padding: 12, 
                  color: colors.white,
                  backgroundColor: colors.dark,
                  borderColor: errors.title ? colors.error : colors.mediumGray,
                }}
                placeholder="Ex: Salário, Conta de luz..."
                placeholderTextColor={colors.mediumGray}
                value={title}
                onChangeText={(text) => setValue("title", text)}
              />
              {errors.title && (
                <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>
                  {String(errors.title?.message || '')}
                </Text>
              )}
            </View>

            <View>
              <Text style={{ color: colors.lightGray, fontWeight: '500', marginBottom: 8 }}>Valor</Text>
              <TextInput
                style={{ 
                  borderWidth: 2, 
                  borderRadius: 8, 
                  padding: 12, 
                  color: colors.white,
                  backgroundColor: colors.dark,
                  borderColor: errors.price ? colors.error : colors.mediumGray,
                }}
                placeholder="Ex: 150,00 (receita) ou -80,50 (despesa)"
                placeholderTextColor={colors.mediumGray}
                value={price}
                onChangeText={(text) => setValue("price", text)}
                keyboardType="numbers-and-punctuation"
              />
              {errors.price && (
                <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>
                  {String(errors.price?.message || '')}
                </Text>
              )}
              <Text style={{ color: colors.mediumGray, fontSize: 12, marginTop: 4 }}>
                Use números positivos para receitas e negativos para despesas
              </Text>
            </View>
          </View>

          {/* Botões */}
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
            <TouchableOpacity
              style={{ 
                paddingHorizontal: 20, 
                paddingVertical: 10, 
                borderWidth: 1, 
                borderColor: colors.mediumGray,
                borderRadius: 8
              }}
              onPress={onClose}
              disabled={isLoading}
            >
              <Text style={{ color: colors.lightGray, fontWeight: '500' }}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{ 
                paddingHorizontal: 20, 
                paddingVertical: 10, 
                backgroundColor: colors.yellow, 
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                opacity: isLoading ? 0.7 : 1
              }}
              onPress={onSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Ionicons name="refresh" size={16} color={colors.dark} style={{ marginRight: 8 }} />
                  <Text style={{ color: colors.dark, fontWeight: '600' }}>Enviando...</Text>
                </>
              ) : (
                <>
                  <Ionicons name="checkmark" size={16} color={colors.dark} style={{ marginRight: 8 }} />
                  <Text style={{ color: colors.dark, fontWeight: '600' }}>Registrar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}