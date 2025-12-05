/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/Navigation/navigation';
import { Login } from './src/screens/Login';
import { SplashScreen } from './src/screens/splash/index';
import { PhoneNumberScreen } from './src/screens/PhoneNumberScreen';
import { PhoneNumberConfirmScreen } from './src/screens/PhoneNumberConfirmScreen';
import { OTPScreen } from './src/screens/OTPScreen';

function App() {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions = {{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="PhoneNumberScreen" component={PhoneNumberScreen} />
        <Stack.Screen name="PhoneNumberConfirmScreen" component={PhoneNumberConfirmScreen} />
        <Stack.Screen name="OTPScreen" component={OTPScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
