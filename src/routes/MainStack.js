import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

import UserStack from './UserStack';
import AltaRetos from './AltaRetos';
import PartipacionReto from './ParticipacionRetoStack';
import AltaMateriales from './AltaMateriales';
import AltaPanel from './AltaPanel';
import LoginInicio from './LoginInicio';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
      initialRouteName='LoginInicio'
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Inicio') iconName = 'home';
            else if (route.name === 'Participación') iconName = 'trophy';
            else if (route.name === 'Usuarios') iconName = 'users';
            else if (route.name === 'Retos') iconName = 'check-circle';
            else if (route.name === 'Materiales') iconName = 'cubes';
            else if (route.name === 'Panel') iconName = 'dashboard';
            else if (route.name === 'LoginInicio') iconName = 'sign-in';
            
            return <Icon name={iconName} size={size} color={color} />;
          }
        })}
      >
        
        <Tab.Screen
          name="Participación"
          component={PartipacionReto}
          options={{ headerShown: false }}
        />
         <Tab.Screen
          name="Retos"
          component={AltaRetos}
          options={{ headerShown: false }}
        />
           <Tab.Screen
          name="Materiales"
          component={AltaMateriales}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Panel"
          component={AltaPanel}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Usuarios"
          component={UserStack}
          options={{ headerShown: false }}
        />
        <Tab.Screen 
          name="LoginInicio"
          component={LoginInicio}
          options={{
            headerShown: false,
            
          }}
        />
       
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default MainTabs;
