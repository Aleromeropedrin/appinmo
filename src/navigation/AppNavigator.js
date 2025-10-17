import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import PropertyList from '../screens/PropertyList';
import AddProperty from '../screens/AddProperty';
import PropertyDetail from '../screens/PropertyDetail';
import ScheduleVisit from '../screens/ScheduleVisit';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'APPINMO' }} />
        <Stack.Screen name="PropertyList" component={PropertyList} options={{ title: 'Propiedades' }} />
        <Stack.Screen name="AddProperty" component={AddProperty} options={{ title: 'Nueva Propiedad' }} />
        <Stack.Screen name="PropertyDetail" component={PropertyDetail} options={{ title: 'Detalle' }} />
        <Stack.Screen name="ScheduleVisit" component={ScheduleVisit} options={{ title: 'Agendar Visita' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}