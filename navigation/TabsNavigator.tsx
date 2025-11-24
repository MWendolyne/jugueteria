// navigation/TabsNavigator.tsx
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import CatalogScreen from "../screens/CatalogScreen";
import ProductDetailScreen from "../screens/ProductDetail";
import PaymentScreen from "../screens/PaymentScreen";
import SuccessScreen from "../screens/SuccessScreen";
import CartScreen from "../screens/CartScreen";


// importar el tipo correcto
import { Product } from "./AppNavigator"; 

export type TabParamList = {
  Catalog: undefined;
  ProductDetail: { product: Product };
  Payment: undefined;
  Success: undefined;
  Cart: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Catalog"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#6C47FF",
        tabBarInactiveTintColor: "#777",
      }}
    >
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          tabBarLabel: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarLabel: "Carrito",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}