import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import Splash from './src/screens/Splash';
import Welcome from './src/screens/Welcome';
import Register from './src/screens/Register';
import Login from './src/screens/Login';
import ForgotPassword from './src/screens/ForgotPassword';
import Hub from './src/screens/Hub';
import Menu from './src/screens/Menu';
import LinkKey from './src/screens/LinkKey';
import NfcRead from './src/screens/NfcRead';
import TapSuccess from './src/screens/TapSuccess';
import History from './src/screens/History';
import MyKey from './src/screens/MyKey';
import Advantages from './src/screens/Advantages';
import AdvantageDetail from './src/screens/AdvantageDetail';
import Confirmation from './src/screens/Confirmation';
import Events from './src/screens/Events';
import EventDetail from './src/screens/EventDetail';

import Balance from './src/screens/Balance';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Hub" component={Hub} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="LinkKey" component={LinkKey} />
        <Stack.Screen name="NfcRead" component={NfcRead} />
        <Stack.Screen name="TapSuccess" component={TapSuccess} />
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="Balance" component={Balance} />
        <Stack.Screen name="MyKey" component={MyKey} />
        <Stack.Screen name="Advantages" component={Advantages} />
        <Stack.Screen name="AdvantageDetail" component={AdvantageDetail} />
        <Stack.Screen name="Confirmation" component={Confirmation} />
        <Stack.Screen name="Events" component={Events} />
        <Stack.Screen name="EventDetail" component={EventDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
