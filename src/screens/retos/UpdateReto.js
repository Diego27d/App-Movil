import React, { useState } from "react";
import { StyleSheet,View,SafeAreaView,ScrollView,KeyboardAvoidingView,Alert,TouchableOpacity,Text,Platform,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";
import MyText from "../../components/MyText";

const UpdateReto = ({ navigation }) => {
  const [retoSearch, setRetoSearch] = useState("");
  const [nombreReto, setNombreReto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [puntaje, setPuntaje] = useState("");
  const [fechaLimite, setFechaLimite] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [originalKey, setOriginalKey] = useState(null);

const searchReto = async () => {
  if (!retoSearch.trim()) {
    Alert.alert("El nombre del reto es requerido");
    return;
  }

  try {
    const storedRetos = await AsyncStorage.getItem("retos");
    const retos = storedRetos ? JSON.parse(storedRetos) : [];

    const retoEncontrado = retos.find((r) =>
      r.reto.toLowerCase() === retoSearch.toLowerCase()
    );

    if (!retoEncontrado) {
      Alert.alert("Reto no encontrado");
      return;
    }

    setNombreReto(retoEncontrado.reto);
    setDescripcion(retoEncontrado.descripcion);
    setCategoria(retoEncontrado.categoria);
    setPuntaje(String(retoEncontrado.puntaje));
    setFechaLimite(new Date(retoEncontrado.fechaLimite));
    setOriginalKey(retoEncontrado.id); // usamos el ID para identificar el reto
  } catch (err) {
    console.error(err);
    Alert.alert("Error al buscar el reto");
  }
};

 const updateReto = async () => {
  if (!nombreReto.trim() || !descripcion.trim() || !categoria.trim() || !puntaje.trim()) {
    Alert.alert("Por favor, completa todos los campos");
    return;
  }

  try {
    const storedRetos = await AsyncStorage.getItem("retos");
    let retos = storedRetos ? JSON.parse(storedRetos) : [];

    const index = retos.findIndex((r) => r.id === originalKey);
    if (index === -1) {
      Alert.alert("Reto no encontrado para actualizar");
      return;
    }

    retos[index] = {
      ...retos[index],
      reto: nombreReto,
      descripcion,
      categoria,
      puntaje,
      fechaLimite: fechaLimite.toISOString().split("T")[0],
    };

    await AsyncStorage.setItem("retos", JSON.stringify(retos));

    Alert.alert("Éxito", "Reto actualizado", [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
  } catch (err) {
    console.error(err);
    Alert.alert("Error al actualizar el reto");
  }
};

  const onChangeFecha = (event, selectedDate) => {
    const currentDate = selectedDate || fechaLimite;
    setShowPicker(Platform.OS === "ios");
    setFechaLimite(currentDate);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <KeyboardAvoidingView behavior="padding" style={styles.form}>

            <MyText text="Buscar Reto" style={styles.label} />
            <MyInputText
              placeholder="Nombre del Reto"
              value={retoSearch}
              onChangeText={setRetoSearch}
              style={styles.input}
            />
            <MySingleButton title="Buscar" customPress={searchReto} />

            <MyInputText
              placeholder="Nombre del Reto"
              value={nombreReto}
              onChangeText={setNombreReto}
              style={styles.input}
            />
            <MyInputText
              placeholder="Descripcion"
              value={descripcion}
              onChangeText={setDescripcion}
              style={styles.input}
            />

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={categoria}
                onValueChange={(itemValue) => setCategoria(itemValue)}
                style={{ height: 60 }}
              >
                <Picker.Item label="Categoria" value="" />
                <Picker.Item label="Plastico" value="Plastico" />
                <Picker.Item label="Papel" value="Papel" />
                <Picker.Item label="Vidrio" value="Vidrio" />
                <Picker.Item label="Organico" value="Organico" />
                <Picker.Item label="Otro" value="Otro" />
              </Picker>
            </View>

            <TouchableOpacity
              onPress={() => setShowPicker(true)}
              style={styles.fechaButton}
            >
              <Text style={styles.fechaTexto}>
                Fecha límite: {fechaLimite.toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            {showPicker && (
              <DateTimePicker
                value={fechaLimite}
                mode="date"
                display="default"
                onChange={onChangeFecha}
              />
            )}

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={puntaje}
                onValueChange={(itemValue) => setPuntaje(itemValue)}
                style={{ height: 60 }}
              >
                <Picker.Item label="Selecciona un puntaje" value="" />
                {[...Array(20)].map((_, i) => (  //Recorre un array de 20 elementos para crear las opciones del picker
                  <Picker.Item
                    key={i + 1}
                    label={`${i + 1}`}  //Muestra el número del 1 al 20
                    value={`${i + 1}`} //El valor que se asigna al seleccionar una opcion
                  />
                ))}
              </Picker>
            </View>

            <MySingleButton title="Actualizar" customPress={updateReto} />
          </KeyboardAvoidingView>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default UpdateReto;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  form: {
    padding: 16,
  },
  label: {
    padding: 10,
    marginLeft: 10,
    color: "black",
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
  fechaButton: {
    padding: 15,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
    alignSelf: "center",
    width: 270,
    marginBottom: 10,
  },
  fechaTexto: {
    fontSize: 16,
    color: "#333",
  },
});