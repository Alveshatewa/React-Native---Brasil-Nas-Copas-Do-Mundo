import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Entypo, FontAwesome5  } from '@expo/vector-icons';

import TelaInicio from './components/Home/index'
import TelaFinais from './components/Finals/index'
import TelaTitulos from './components/Titles/index'
import TelaArtilheiros from './components/Artilheries/index'

const Abas = createBottomTabNavigator();

export default function App () {
  return (
    <NavigationContainer >
      <Abas.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          if(route.name === 'Início') {
            return <Entypo name="home" size={size} color={color} />
          } else if(route.name === 'Finais') {
            return <FontAwesome5 name="trophy" size={size} color={color} />
          } else if (route.name === 'Titulos') {
            return <FontAwesome5 name="medal" size={size} color={color} />
          } else if (route.name === 'Artilheiros') {
            return <FontAwesome5 name="futbol" size={size} color={color} />
          }
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}
      >
        <Abas.Screen
          name="Início"
          component = { TelaInicio }
        />
        <Abas.Screen
          name="Finais"
          component = { TelaFinais }
        />
        <Abas.Screen
          name="Titulos"
          component = { TelaTitulos }
        />
        <Abas.Screen
          name="Artilheiros"
          component = { TelaArtilheiros }
        />
      </Abas.Navigator>
    </NavigationContainer>
  )
}