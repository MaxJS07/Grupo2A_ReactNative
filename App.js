import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import InfoScreen from './src/screens/InfoScreen';
//Imports para la creación de la navegación
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Screen2 from './src/screens/Screen2';
import Calculator from './src/screens/Calculator';
import Components from './src/screens/Components';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Info Screen" component={InfoScreen} />
        <Stack.Screen name="Screen 2" component={Screen2} />
        <Stack.Screen name="Calculadora" component={Calculator} />
        <Stack.Screen name="Componentes nativos" component={Components} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 20,
    color: "blue",
    fontWeight: "bold",
    textAlign: "center"
  }
});
