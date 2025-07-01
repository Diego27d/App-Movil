import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomePanel from "../screens/PanelUsuario/HomePanel";
import UserList from "../screens/PanelUsuario/UserList";
import UserDetalles from "../screens/PanelUsuario/UserDetalles";

const Stack = createStackNavigator();

const AltaPanel = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="UserList" 
      component={UserList} 
      options={{ title: "Lista de Usuarios" }}
       />
      <Stack.Screen name="UserDetalles" 
      component={UserDetalles} 
      options={{ title: "Detalles del Usuario" }} 
      />
    </Stack.Navigator>
  );
};

export default AltaPanel;
