import React, { useState } from "react";
import {StyleSheet,View,SafeAreaView,ScrollView,KeyboardAvoidingView,Alert,TouchableOpacity,Text,Image, Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";

const CrearMaterial = ({ navigation }) => {
  const [Nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [image, setImage] = useState(null);

  const elegirImagen = () => { //Te da opciones para elegir una imagen
    Alert.alert(
      "Seleccionar imagen",
      "¿Cómo deseas subir la imagen?",
      [
        { text: "Cámara", onPress: tomarFoto },
        { text: "Galería", onPress: seleccionarDesdeGaleria },
        { text: "Cancelar", style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  const seleccionarDesdeGaleria = async () => { // Solicita permiso para acceder a la galería
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permiso denegado", "Activa el acceso a la galería para continuar.");
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({ // Muestra la galería
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!res.canceled && res.assets?.length) {
      setImage(res.assets[0].uri);
    }
  };

  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync(); // Solicita permiso para acceder a la cámara
    if (status !== "granted") {
      Alert.alert("Permiso denegado", "Activa el acceso a la cámara para continuar.");
      return;
    }

    const res = await ImagePicker.launchCameraAsync({ // Pone la cámara
      allowsEditing: true,
      quality: 1,
    });

    if (!res.canceled && res.assets?.length) {
      setImage(res.assets[0].uri);
    }
  };

  const clearData = () => {
    setNombre("");
    setCategoria("");
    setImage(null);
  };

  const guardarMaterial = async () => {
    if (!Nombre.trim()) { // Verifica si el nombre del material está vacío
      Alert.alert("Ingrese el nombre del material");
      return;
    }
    if (!categoria.trim()) {
      Alert.alert("Ingrese una categoría");
      return;
    }
    if (!image) {
      Alert.alert("Seleccione una imagen");
      return;
    }
    
    const exist = await AsyncStorage.getItem(`material_${Nombre}`); //Verifica para que no se repitan los materiales
    if (exist) {
      Alert.alert("Ya existe un material con ese nombre.");
      return;
    }

    try {
      const material = { Nombre, categoria, image }; // Crea un objeto material con los datos ingresados
      await AsyncStorage.setItem(`material_${Nombre}`, JSON.stringify(material)); // Guarda el material en AsyncStorage
      clearData();
      Alert.alert(
        "Éxito",
        "Material registrado!!!",
        [{ text: "OK", onPress: () => navigation.navigate("HomeMaterial") }],
        { cancelable: false }
      );
    } catch (error) {
      console.error(error);
      Alert.alert("Error al registrar material.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <TouchableOpacity onPress={elegirImagen} style={styles.imageContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} /> // Muestra la imagen seleccionada o tomada
          ) : (
            <View style={styles.placeholder}>
              <Text>Agregar Foto</Text>
            </View>
          )}
        </TouchableOpacity>

        <ScrollView>
          <KeyboardAvoidingView style={styles.generalView}>
            <MyInputText
              placeholder="Nombre del Material"
              value={Nombre}
              onChangeText={setNombre}
              style={styles.input}
            />

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={categoria}
                onValueChange={(itemValue) => setCategoria(itemValue)} //Desplegable de categorias
                style={{ height: 60 }}
              >
                <Picker.Item label="Categoría" value="" />
                <Picker.Item label="Plástico" value="Plastico" />
                <Picker.Item label="Papel" value="Papel" />
                <Picker.Item label="Vidrio" value="Vidrio" />
                <Picker.Item label="Orgánico" value="Organico" />
                <Picker.Item label="Otro" value="Otro" />
              </Picker>
            </View>

            <MySingleButton title="Guardar Reto" customPress={guardarMaterial} />
          </KeyboardAvoidingView>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CrearMaterial;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  generalView: {
    padding: 16,
  },
  input: {
    marginBottom: 10,
    padding: 15,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
  },
  pickerContainer: {
    width: 270,
    alignSelf: "center",
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
    overflow: "hidden",
    marginBottom: 10,
  },
  imageContainer: {
    height: 200,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    overflow: "hidden",
    width: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
});
