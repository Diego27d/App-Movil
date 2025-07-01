import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import login from "../screens/Login/Login";
const Stack = createStackNavigator();

const LoginInicio = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={login}
        options={{ title: "Iniciar Sesión" }}
      />
    </Stack.Navigator>
  );
};

export default LoginInicio;
