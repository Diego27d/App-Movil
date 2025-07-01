import React from "react";
import { createStackNavigator } from "@react-navigation/stack";


import HomeMaterial from "../screens/AltaMateriales/HomeMaterial";
import CrearMaterial from "../screens/AltaMateriales/CrearMaterial";
import ViewMateriales from "../screens/AltaMateriales/ViewMateriales";

const Stack = createStackNavigator();

const AltaMateriales = () => {
  return (
    <Stack.Navigator initialRouteName="HomeMaterial">
      <Stack.Screen
        name="HomeMaterial"
        component={HomeMaterial}
        options={{ title: "" }}
      />
      <Stack.Screen
        name="CrearMaterial"
        component={CrearMaterial}
        options={{ title: "Crear Material" }}
        />

      <Stack.Screen
        name="ViewMateriales"
        component={ViewMateriales}
        options={{ title: "Ver Materiales" }}
      />
    
    </Stack.Navigator>
  );
};

export default AltaMateriales;