import React, { useState } from "react";
import { StyleSheet, View, SafeAreaView, ScrollView, KeyboardAvoidingView, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyInputText from "../../components/MyInputText";
import MySingleButton from "../../components/MySingleButton";
import DateTimePicker from "@react-native-community/datetimepicker";
import { TouchableOpacity, Text, Platform } from "react-native";
import { Picker } from '@react-native-picker/picker';


const CreateReto = ({ navigation }) => {
  const [reto, setReto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [puntaje, setPuntaje]  = useState("");
  const [fechaLimite, setFechaLimite] = useState(new Date());   
  const [showPicker, setShowPicker]= useState(false);    // Estado para controlar la visibilidad del DateTimePicker

    const clearData = () => {
        setReto("");
        setDescripcion("");
        setCategoria("");
        setPuntaje("");
        setFechaLimite(new Date());
        setShowPicker(false);  
    }

    const guardarReto = async () => {
    if (!reto.trim() || !descripcion.trim() || !categoria.trim() || !puntaje.trim()) {
      Alert.alert("Por favor, complete todos los campos.");
      return;
    }

    const nuevoReto = {
      id: Date.now(), // importante para clave única
      reto,
      descripcion,
      categoria,
      puntaje,
      fechaLimite: fechaLimite.toISOString().split("T")[0],
    };

    try {
      const retosExistentes = JSON.parse(await AsyncStorage.getItem("retos")) || [];
      retosExistentes.push(nuevoReto);
      await AsyncStorage.setItem("retos", JSON.stringify(retosExistentes));
      clearData();
      Alert.alert("Éxito", "Reto creado correctamente.", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo guardar el reto.");
    }
  };

  const onChangeFecha = (event, selectedDate) => {
    const currentDate = selectedDate || fechaLimite;
    setShowPicker(Platform.OS === "ios"); // En iOS se mantiene visible
    setFechaLimite(currentDate);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <ScrollView>
          <KeyboardAvoidingView style={styles.generalView}>
            <MyInputText
              placeholder="Nombre del reto"
              value={reto}
              onChangeText={setReto}
              style={styles.input}
            />
            <MyInputText
              placeholder="Descripción"
              value={descripcion}
              onChangeText={setDescripcion}
              style={styles.input}
            />
             <View style={{
               width: 270,
               alignSelf: "center",
               borderRadius: 8,
               backgroundColor: "#e0e0e0",
               overflow: "hidden",
               marginBottom: 10
              }}>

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
             style={[
             styles.fechaButton,
             { width: 270,
               alignSelf: "center", 
               borderRadius: 8,
               backgroundColor: "#e0e0e0",
               overflow: "hidden", 
               marginBottom: 10 } //Defini el cs de los despegables aqui porque en el cs no toma los valores.
              ]}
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
            <View style={{
               width: 270,
               alignSelf: "center",
               borderRadius: 8,
               backgroundColor: "#e0e0e0",
               overflow: "hidden",
               marginBottom: 10
            }}>
              <Picker
                selectedValue={puntaje}
                onValueChange={(itemValue) => setPuntaje(itemValue)}
                style={{ height: 60 }}
              >
                <Picker.Item label="Selecciona un puntaje" value="" />
                {[...Array(20)].map((_, i) => (  //Crea un array de 20 elementos y con el map lo recorre
                  <Picker.Item key={i + 1} label={`${i + 1}`} value={`${i + 1}`} /> //key es necesario para que react pueda identificar cada elemento de la lista
                ))}                                                                 //label es el texto que se muestra del 1 al 20  
              </Picker>                                                             //value es el valor que se guarda al seleccionar un opcion del 1 al 20
            </View>
              <MySingleButton title="Guardar Reto" customPress={guardarReto} />
          </KeyboardAvoidingView>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CreateReto;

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
  fechaButton: {
    padding: 15,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
    marginBottom: 10,
  },
  fechaTexto: {
    fontSize: 16,
    color: "#333",
  },
pickerContainer: {
  marginBottom: 10,
  borderRadius: 8,

  overflow: "hidden", 
},
pickerLabel: {
  fontSize: 16,
  color: "#333",
  marginBottom: 5,
},
picker: {
  height: 50,
  backgroundColor: "#e0e0e0",
  borderRadius: 8,
  paddingLeft: 15,
  paddingRight: 15,
},
});