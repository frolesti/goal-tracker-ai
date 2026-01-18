import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import GoalFormScreen from './src/screens/GoalFormScreen';
import PlanScreen from './src/screens/PlanScreen';

// Nota: Necessitaràs instal·lar @react-navigation/native i les dependències relacionades
// npm install @react-navigation/native @react-navigation/native-stack

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Goal Tracker AI' }} />
        <Stack.Screen name="GoalForm" component={GoalFormScreen} options={{ title: 'Defineix el teu objectiu' }} />
        <Stack.Screen name="Plan" component={PlanScreen} options={{ title: 'El teu Pla' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
