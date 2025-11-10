import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AppLayout(){
  return(
    <Tabs 
      initialRouteName="home-screen" 
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0A0A0A',
          borderTopColor: '#2A2A2A',
          borderTopWidth: 1, 
          paddingBottom: 16,
          height: 60,
        },
        tabBarActiveTintColor: '#F2CD13',
        tabBarInactiveTintColor: '#6B7280',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen 
        name="home-screen" 
        options={{
          title: "Home",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? "home" : "home-outline"} 
              size={size} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen 
        name="transaction-screen" 
        options={{
          title: "Transações",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? "card" : "card-outline"} 
              size={size} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}