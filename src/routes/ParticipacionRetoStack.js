import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import ParticipacionReto from "../screens/ParticipacionRetos.js/ParticipacionReto";
import ViewParticipaciones from "../screens/ParticipacionRetos.js/ViewParticipaciones";
import HomeParticipacion from "../screens/ParticipacionRetos.js/HomeParticipacion";

const Stack = createStackNavigator();

const ParticipacionRetoStack = () => {
    return (
        <Stack.Navigator initialRouteName="HomeParticipacion">
            <Stack.Screen
                name="HomeParticipacion"
                component={ HomeParticipacion }
                options={{ title: "" }}
            />
            <Stack.Screen
                name="ParticipacionReto"
                component={ ParticipacionReto }
                options={{ title: "Participación" }}
            />
            <Stack.Screen
                name="ViewParticipaciones"
                component={ ViewParticipaciones }
                options={{ title: "Mis Participaciones" }}  
            />

        </Stack.Navigator>
    );
};

export default ParticipacionRetoStack;