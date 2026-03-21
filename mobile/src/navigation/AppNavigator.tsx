import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BondCalculatorScreen from '../screens/BondCalculator/BondCalculatorScreen';
import { AppStackParamList } from '../types/navigation/appNavigator';


const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="BondCalculator"
        component={BondCalculatorScreen}
        options={{ title: 'Bond Yield Calculator' }}
      />
    </Stack.Navigator>
  );
}
