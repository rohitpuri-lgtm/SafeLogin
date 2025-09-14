import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/screens/login/loginScreen';
import HomeScreen from './src/screens/home/homeScreen';

const Stack = createStackNavigator();

const LOGIN_SCREEN = 'LoginScreen';
const HOME_SCREEN = 'HomeScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name={LOGIN_SCREEN}
            component={LoginScreen}
            options={{ title: 'Safe Login' }}
          />
          <Stack.Screen
            name={HOME_SCREEN}
            component={HomeScreen}
            options={{ title: 'Welcome' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
