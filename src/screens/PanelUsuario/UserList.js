import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
   const fetchUsers = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys(); // Obtiene todas las claves de AsyncStorage

      const userKeys = keys.filter( 
        key => !key.startsWith("participacion_") && key !== "retos" // Filtra las claves que no son de participaciones ni de retos , para evitar que aparezcan en la lista de usuarios como si fueran usuarios
      );

      const stores = await AsyncStorage.multiGet(userKeys); // Obtiene los valores de las claves filtradas 

      const allUsers = stores.map(([key, value]) => {
        try {
          return JSON.parse(value);
        } catch {
          return null;
        }
      }).filter(user => user !== null && user.userName);

      setUsers(allUsers);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

    const unsubscribe = navigation.addListener("focus", fetchUsers); // Esto asegura que la lista de usuarios se actualice cada vez que entras
    fetchUsers(); 
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate("UserDetalles", { user: item })}
    >
      <Image
        source={{ uri: item.imagen || "https://via.placeholder.com/50" }}  //Esto es una imagen predeterminada para que no quede vacio si no hay imagen
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.userName}</Text>
        <Text>Puntos: {item.points || 0}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuarios Registrados</Text>
      <FlatList
        data={users} // Lista de usuarios obtenida de AsyncStorage
        renderItem={renderItem} // Renderiza cada usuario con el componente renderItem
        keyExtractor={(item, index) => item.userName || index.toString()} // Esto es la clave unica para cada elemento si userName esta vacio usa el indice del elemento en la lista como string
        ListEmptyComponent={<Text>No hay usuarios registrados.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  item: {
    flexDirection: "row",
    backgroundColor: "#e0f2f1",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#cfd8dc",
  },
  info: {
    marginLeft: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
