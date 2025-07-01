import React, { useState } from "react";
import { StyleSheet,View,SafeAreaView,ScrollView,KeyboardAvoidingView,Alert,TouchableOpacity,Image,Text,TextInput,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MyText from "../../components/MyText";
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

const UpdateUser = () => {
  const [userNameSearch, setUserNameSearch] = useState("");
  const [userName, setUserName] = useState("");
  const [userEdad, setEdad] = useState("");
  const [userZona, setZona] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPassword, setPassword] = useState("");
  const [userImage, setUserImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const searchUser = async () => {
    if (!userNameSearch.trim()) {
      Alert.alert("El nombre de usuario es requerido!");
      return;
    }

    try {
      const user = await AsyncStorage.getItem(userNameSearch);
      if (user) {
        const userData = JSON.parse(user);
        setUserName(userData.userName);
        setEmail(userData.email);
        setEdad(userData.edad || "");
        setZona(userData.zona || "");
        setPassword(userData.password || "");
        setUserImage(userData.imagen || null);
      } else {
        Alert.alert("Usuario no encontrado!");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error al buscar usuario.");
    }
  };

  const updateUser = async () => {
    if (!userName.trim()) {
      Alert.alert("El nombre de usuario es requerido!");
      return;
    }
    if (!userEdad.trim()) {
      Alert.alert("Ingrese su edad");
      return;
    } else if (parseInt(userEdad) < 8 || parseInt(userEdad) > 99) {
      Alert.alert("Su edad debe estar entre 8 y 99");
      return;
    }
    if (!userZona.trim()) {
      Alert.alert("Ingrese su Barrio o Zona");
      return;
    }
    if (!userEmail.trim()) {
      Alert.alert("Ingrese su email");
      return;
    } else if (
      userEmail.indexOf("@gmail.com") === -1 &&
      userEmail.indexOf("@hotmail.com") === -1
    ) {
      Alert.alert("El email debe ser de Gmail o Hotmail");
      return;
    }
    if (!userPassword.trim()) {
      Alert.alert("Ingrese su contraseña");
      return;
    }

    try {
      const user = {
        userName,
        edad: userEdad,
        zona: userZona,
        email: userEmail,
        password: userPassword,
        imagen: userImage,
      };
      await AsyncStorage.setItem(userName, JSON.stringify(user));
      Alert.alert("Usuario actualizado");
    } catch (error) {
      console.error(error);
      Alert.alert("Error al actualizar el usuario.");
    }
  };

  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Se requieren permisos para acceder a la galería.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Se requieren permisos para acceder a la cámara.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  const elegirImagen = () => {
    Alert.alert(
      "Seleccionar imagen",
      "¿Cómo deseas subir la imagen?",
      [
        { text: "Cámara", onPress: takePhoto },
        { text: "Galería", onPress: pickImage },
        { text: "Cancelar", style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <View style={styles.generalView}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <KeyboardAvoidingView behavior="padding">
              <MyText text="Buscar Usuario" style={styles.text} />
              <MyInputText
                placeholder="Ingrese el nombre de Usuario"
                style={styles.inputStyle}
                onChangeText={setUserNameSearch}
                value={userNameSearch}
              />
              <MySingleButton title="Buscar" customPress={searchUser} />

              <TouchableOpacity
                onPress={elegirImagen}
                style={{ alignItems: "center", marginVertical: 15 }}
              >
                {userImage ? (
                  <Image
                    source={{ uri: userImage }}
                    style={{ width: 120, height: 120, borderRadius: 60 }}
                  />
                ) : (
                  <View
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: 60,
                      backgroundColor: "#ccc",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text>Agregar Foto</Text>
                  </View>
                )}
              </TouchableOpacity>

              <MyInputText
                placeholder="Nombre de Usuario"
                value={userName}
                onChangeText={setUserName}
              />
              <MyInputText
                placeholder="Edad"
                value={userEdad}
                onChangeText={setEdad}
                keyboardType="numeric"
              />
              <MyInputText
                placeholder="Zona/Barrio"
                value={userZona}
                onChangeText={setZona}
              />
              <MyInputText
                placeholder="Correo Electrónico"
                value={userEmail}
                onChangeText={setEmail}
                keyboardType="email-address"
              />

              <View style={styles.wrapperInput}>
                <View style={styles.passwordContainer}>
                  <TextInput
                    placeholder="Contraseña"
                    value={userPassword}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    style={styles.passwordInput}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.iconButton}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={24}
                      color="#007AFF"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <MySingleButton title="Actualizar" customPress={updateUser} />
            </KeyboardAvoidingView>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default UpdateUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  generalView: {
    flex: 1,
  },
  text: {
    padding: 10,
    marginLeft: 25,
    color: "black",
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
