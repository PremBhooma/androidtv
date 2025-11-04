import { View, Text } from 'react-native'
import React from 'react'
import "./global.css"
import { NavigationContainer } from '@react-navigation/native';
import AppRouter from './AppRouter';
const App = () => {
  console.log("App Rendered")
  return (
    <NavigationContainer>
      <AppRouter/>
    </NavigationContainer>
  )
}
 
export default App