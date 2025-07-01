import React, { useState } from "react";
import { StyleSheet, View, SafeAreaView, Alert, KeyboardAvoidingView, ScrollView } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";

const DeleteReto = ({ navigation }) => {
  const [retoNombre, setRetoNombre] = useState("");

  const deleteReto = async () => {
    if (!retoNombre.trim()) {
      Alert.alert("Por favor ingrese el nombre del reto a eliminar.");
      return;
    }

    try {
      const storedRetos = await AsyncStorage.getItem("retos");
      const retos = storedRetos ? JSON.parse(storedRetos) : []; // Obtiene los retos y los convierte a un array

      const nuevosRetos = retos.filter(r => r.reto.toLowerCase() !== retoNombre.trim().toLowerCase());  //Filtra los retos para eliminar el que coincide con el nombre ingresado

      if (retos.length === nuevosRetos.length) {
        Alert.alert("Reto no encontrado.");
        return;
      }

      await AsyncStorage.setItem("retos", JSON.stringify(nuevosRetos));  //Guarda los retos actualizados en AsyncStorage
      Alert.alert("Reto eliminado correctamente.");
      navigation.navigate("HomeScreen"); //Te devuelve a la pantalla principal
    } catch (error) {
      console.error(error);
      Alert.alert("Error al eliminar el reto.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <ScrollView>
          <KeyboardAvoidingView style={styles.keyboardView}>
            <MyInputText
              placeholder="Nombre del reto"
              onChangeText={setRetoNombre}
            />
            <MySingleButton title="Borrar reto" customPress={deleteReto} />
          </KeyboardAvoidingView>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default DeleteReto;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
});
