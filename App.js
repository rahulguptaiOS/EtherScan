import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Provider } from 'react-redux';
import  store from './redux/store';
import Home from './screens/home/home'
import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';
import ThemeProvider from './theme/theme_provider';

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={
              {
                headerStyle: { backgroundColor: '#000' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' }
              }
            }
          >
          <Stack.Screen name = "Home" component={ Home } options={{ 
            title: "",
            headerLeft: () => (
            <Text style = {style.title}> Ether Scan </Text>
            )
          }}/>
          </Stack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </Provider>
  );
}

const style = StyleSheet.create(
  {
    title: {
      'color': '#fff',
      fontSize: '24'
    },
    button: {
      borderRadius: 5,
      borderColor: '#fff',
      borderWidth: 1,
      padding: 5
    }
  }
)
