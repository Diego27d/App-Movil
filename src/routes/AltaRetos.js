import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeReto from "../screens/retos/HomeRetos";
import CreateReto from "../screens/retos/CreateReto";
import ViewAllRetos from "../screens/retos/ViewAllRetos";
import DeleteReto from "../screens/retos/DeleteReto";
import UpdateReto from "../screens/retos/UpdateReto";

const Stack = createStackNavigator();

const AltaRetos = () => {
  return (
    <Stack.Navigator >
      <Stack.Screen
        name="HomeReto"
        component={HomeReto}
        options={{ title: "" }}
      />
      <Stack.Screen
        name="CreateReto"
        component={CreateReto}
        options={{ title: "Crear Reto" }}
      />
      <Stack.Screen
        name="UpdateReto"
        component={UpdateReto}
        options={{ title: "Actualizar Reto" }}
      />
      <Stack.Screen
        name="DeleteReto"
        component={DeleteReto}
        options={{ title: "Eliminar Reto" }}
      />
         <Stack.Screen
        name="ViewAllRetos"
        component={ViewAllRetos}
        options={{ title: "Ver todos los Retos" }}
      />
    </Stack.Navigator>
  );
};

export default AltaRetos;
