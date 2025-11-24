import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import LoginScreen from '../screens/LoginScreen';
import TabsNavigator from './TabsNavigator';
import ProductDetail from '../screens/ProductDetail';
import PaymentScreen from '../screens/PaymentScreen';
import SuccessScreen from '../screens/SuccessScreen';
import CatalogScreen from "../screens/CatalogScreen";



export type Product = {
  id: string;
  name: string;
  price: string;
  image: any;
};

export type RootStackParamList = {
  Login: undefined;
  Tabs: undefined;
  Payment: undefined;
  Success: undefined;
  ProductDetail: { product: Product };
  Catalog: undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />

        <Stack.Screen
         name="Catalog"
          component={CatalogScreen}
          options={{ headerShown: false }}
          />

        <Stack.Screen 
          name="Tabs" 
          component={TabsNavigator}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="ProductDetail"
          component={ProductDetail}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Payment"
          component={PaymentScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Success"
          component={SuccessScreen}
          options={{ headerShown: false }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}