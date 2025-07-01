import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LoginInicio = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loadUser = async () => {
    const storedUser = await AsyncStorage.getItem("currentUser");
    if (storedUser) setUser(JSON.parse(storedUser));
    else setUser(null);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadUser);
    return unsubscribe;
  }, [navigation]);

  const handleLogin = async () => {
    try {
      const userData = await AsyncStorage.getItem(`user_${email.trim()}`);

      if (!userData) {
        Alert.alert("Error", "Usuario no encontrado.");
        return;
      }

      const user = JSON.parse(userData);

      if (user.password === password) {
        await AsyncStorage.setItem("currentUser", JSON.stringify(user));
        setUser(user);
        Alert.alert("Éxito", `Bienvenido, ${user.userName}`);
      } else {
        Alert.alert("Error", "Contraseña incorrecta.");
      }
    } catch (error) {
      Alert.alert("Error", "Algo salió mal al iniciar sesión.");
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("currentUser");
    setUser(null);
    setEmail("");
    setPassword("");
    Alert.alert("Sesión cerrada");
  };

  return (
    <View style={styles.container}>
      {user ? (
        <>
          <Text style={styles.welcomeText}>Hola, {user.userName}!</Text>
          <Button title="Cerrar Sesión" onPress={handleLogout} />
        </>
      ) : (
        <>
          <Text style={styles.title}>Iniciar Sesión</Text>
          <TextInput
            placeholder="Correo Electrónico"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Contraseña"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
          <Button title="Ingresar" onPress={handleLogin} />

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Usuarios", {
                screen: "RegisterUser",
              })
            }
            style={styles.registerLink}
          >
            <Text style={styles.registerText}>Registrarse</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default LoginInicio;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
  },
  registerLink: {
    marginTop: 20,
    alignItems: "center",
  },
  registerText: {
    color: "blue",
    textDecorationLine: "underline",
  },
  welcomeText: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
  },
});
