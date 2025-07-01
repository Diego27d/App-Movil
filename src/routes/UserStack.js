import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/Users/HomeUsers";
import RegisterUser from "../screens/Users/RegisterUser";
import UpdateUser from "../screens/Users/UpdateUser";
import ViewAllUsers from "../screens/Users/ViewAllUsers";
import ViewUser from "../screens/Users/ViewUser";
import DeleteUser from "../screens/Users/DeleteUser";

const Stack = createStackNavigator();

const UserStack = () => {
    return (
        <Stack.Navigator initialRouteName="HomeScreen">
            <Stack.Screen
                name="HomeScreen"
                component={ HomeScreen }
                options={{ title: "" }}
            />
            <Stack.Screen
                name="RegisterUser"
                component={ RegisterUser }
                options={{ title: "Registrar Usuario" }}
            />
            <Stack.Screen
                name="UpdateUser"
                component={ UpdateUser }
                options={{ title: "Modificar Usuario" }}
            />
            <Stack.Screen
                name="ViewAllUsers"
                component={ ViewAllUsers }
                options={{ title: "Ver todos los usuarios" }}
            />
            <Stack.Screen
                name="ViewUser"
                component={ ViewUser }
                options={{ title: "Ver Usuario" }}
            />
            <Stack.Screen
                name="DeleteUser"
                component={ DeleteUser }
                options={{ title: "Borrar Usuario" }}
            />
        </Stack.Navigator>
    );
};

export default UserStack;
