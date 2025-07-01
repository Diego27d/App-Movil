import React, { useState } from "react";
import { StyleSheet, View, SafeAreaView, Alert, Image, TouchableOpacity, Text , TextInput} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";
import * as ImagePicker from 'expo-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Ionicons } from "@expo/vector-icons";

const RegisterUser = ({ navigation }) => {
  const [userName, setUserName] = useState('');
  const [edad, setEdad] = useState('');
  const [zona, setZona] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [imagen, setImagen] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const elegirImagen = () => {
    Alert.alert(
      'Seleccionar imagen',
      '¿Cómo deseas subir la imagen?',
      [
        { text: 'Cámara', onPress: tomarFoto },
        { text: 'Galería', onPress: seleccionarDesdeGaleria },
        { text: 'Cancelar', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const seleccionarDesdeGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync(); //Solicita permiso para acceder a la galería
    if (status !== 'granted') { //Verifica si el permiso fue otorgado
      Alert.alert('Permiso denegado', 'Activa el acceso a la galería para continuar.');
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({ //Muestra la galeria 
      mediaTypes: ImagePicker.MediaTypeOptions.Images, //Permite seleccionar solo imagenes
      quality: 1, //calidad de la imagen
      allowsEditing: true, //Permite editar la imagen antes de seleccionarla
      aspect: [1,1], //Es el estilo de la imagen
    });

    if (!res.canceled && res.assets?.length) {
      setImagen(res.assets[0].uri);
    }
  };

  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync(); //Solicita permiso para acceder a la cámara
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Activa el acceso a la cámara para continuar.');
      return;
    }

    const res = await ImagePicker.launchCameraAsync({ //Pone la camara
      allowsEditing: true,
      quality: 1,
      aspect: [1,1],
    });

    if (!res.canceled && res.assets?.length) { //Verifica si la imagen fue seleccionada
      setImagen(res.assets[0].uri); //Establece la imagen seleccionada
    }
  };

  const clearData = () => {
    setUserName("");
    setEdad("");
    setZona("");
    setPassword("");
    setEmail("");
    setImagen(null);
  };

  const registerUser = async () => {
    if (!userName.trim()) {
      Alert.alert("Ingrese su nombre de usuario");
      return;
    }
    if (!edad.trim()) {
      Alert.alert("Ingrese su edad");  //Valida que no sea un campo vacio 
    } else if (parseInt(edad) < 8 || parseInt(edad) > 99) { //Valida que edad este entre 8 y 99
      Alert.alert("Su edad debe estar entre 8 y 99");
      return;
    }
    if (!zona.trim()) {
      Alert.alert("Ingrese su Barrio o Zona");
      return;
    }
    if (!email.trim()){
      Alert.alert("Ingrese su email ");
      } else if (email.indexOf("@gmail.com") === -1 && email.indexOf("@hotmail.com") === -1) {
      Alert.alert("El email debe ser de Gmail o Hotmail");
      return;
    }
    if (!password.trim()) {
      Alert.alert("Ingrese su constraseña");
      return;
    }

    try {
      // Guardamos el usuario con key 'userEmail'
      const user = { userName, edad, zona, email, password, imagen };
await AsyncStorage.setItem(`user_${email}`, JSON.stringify(user));
      clearData();
      Alert.alert(
        "Éxito",
        "Usuario registrado!!!",
        [{ text: "OK", onPress: () => navigation.navigate("HomeScreen") }],
        { cancelable: false }
      );
    } catch (error) {
      console.error(error);
      Alert.alert("Error al registrar usuario.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
        enableOnAndroid={true}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={40}
      >
        <View style={styles.generalView}>
          <TouchableOpacity onPress={elegirImagen} style={styles.imageContainer}>
            {imagen ? (
              <Image source={{ uri: imagen }} style={styles.image} />
            ) : (
              <View style={styles.placeholder}>
                <Text>Agregar Foto</Text>
              </View>
            )}
          </TouchableOpacity>

          <MyInputText
            placeholder="Nombre de Usuario"
            onChangeText={setUserName}
            value={userName}
            style={styles.input}
          />
          <MyInputText
            placeholder="Edad"
            keyboardType="numeric" //permite solo numeros 
            onChangeText={(text) => {
              const soloNumeros = text.replace(/[^0-9]/g, ''); //Esto permite que se ingresen numeros del 0 al 9
              if (soloNumeros.length >=0 ) setEdad(soloNumeros);
              
            }}
            value={edad}
            style={styles.input}
          />
          <MyInputText
            placeholder="Zona/Barrio"
            onChangeText={setZona}
            value={zona}
            style={styles.input}
          />
          <MyInputText
            placeholder="Correo Electrónico"
            keyboardType="email-address"
            onChangeText={setEmail}
            value={email}
            style={styles.input}
          />
          <View style={styles.wrapperInput}>
             <View style={styles.passwordContainer}>
              <TextInput
                    placeholder="Contraseña"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    style={styles.passwordInput}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.iconButton}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"} //Icono para mostrar contraseña
                      size={24}
                      color="#007AFF"
                    />
                  </TouchableOpacity>
                </View>
              </View>

          <MySingleButton title="Guardar Usuario" customPress={registerUser} />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default RegisterUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  generalView: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    padding: 15,
    marginBottom: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },

  wrapperInput: {
    marginHorizontal: 25,
    marginVertical: 5,
  },
  inputStyle: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginVertical: 5,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
  },
  iconButton: {
    paddingHorizontal: 10,
  },
});

