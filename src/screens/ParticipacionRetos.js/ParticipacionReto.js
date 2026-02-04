import React, { useState, useEffect } from 'react';
import { View,Text,Image,TextInput,Alert,StyleSheet,TouchableOpacity,} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';

const ParticipacionReto = ({ navigation }) => {
  const [retos, setRetos]= useState([]);
  const [selectedReto, setSelectedReto]= useState(null);
  const [imagen, setImagen]= useState(null);
  const [ubicacion, setUbicacion]= useState(null);
  const [comentario, setComentario]= useState('');

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("retos"); // Obtiene los retos guardados 
        setRetos(raw ? JSON.parse(raw) : []); // Convierte el string a un array de objetos
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'No fue posible cargar los retos guardados.');
      }
    })();
  }, []);

  const elegirImagen = () => {
    Alert.alert(
      'Seleccionar imagen',
      '¿Como deseas subir la imagen?',
      [
        { text: 'Cámara', onPress: tomarFoto },
        { text: 'Galería', onPress: seleccionarDesdeGaleria },
        { text: 'Cancelar', style: 'cancel' }, 
      ],
      { cancelable: true }
    );
  };

  const seleccionarDesdeGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync(); // Solicita permiso para acceder a la galería
    if (status !== 'granted') { // Verifica si el permiso fue otorgado
      Alert.alert('Permiso denegado', 'Activa el acceso a la galería para continuar.'); 
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({ // Muestra la galería
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!res.canceled && res.assets?.length) {
      setImagen(res.assets[0].uri);
    }
  };

  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync(); // Solicita permiso para acceder a la cámara
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Activa el acceso a la cámara para continuar.');
      return;
    }

    const res = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!res.canceled && res.assets?.length) {
      setImagen(res.assets[0].uri);
    }
  };

  const obtenerUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync(); // Solicita permiso para acceder a la ubicación
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Activa la ubicación para continuar.');
      return;
    }

    try {
      const { coords } = await Location.getCurrentPositionAsync({}); // Obtiene la ubicación actual
      setUbicacion(coords);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'No se pudo obtener la ubicación actual.');
    }
  };

  const enviarParticipacion = async () => {
    if (!selectedReto || !imagen || !ubicacion) { //Verifica que este todo completo
      Alert.alert('Faltan datos', 'Selecciona un reto, sube una foto y obtén la ubicación antes de enviar.');
      return;
    }

    const nuevaParticipacion = {
      retoId: selectedReto,
      imagen,
      ubicacion,
      comentario,
      estado: 'Pendiente', // Estado inicial de la participación
      fecha: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem( // Guarda la participación en AsyncStorage
        `participacion_${selectedReto}_${Date.now()}`, 
        JSON.stringify(nuevaParticipacion)  
      );
      Alert.alert('¡Éxito!', 'Participación guardada.');
      setSelectedReto(null);
      setImagen(null);
      setUbicacion(null); 
      setComentario('');
      navigation.goBack?.(); //Vuelve a la pantalla anterior
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'No se pudo guardar la participación.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Picker
          selectedValue={selectedReto} // Valor seleccionado del Picker
          onValueChange={setSelectedReto} // Actualiza el estado al cambiar el valor
          style={{ height: 60 }}
        >
          <Picker.Item label="Selecciona un reto" value={null} />
          {retos.map((r) => (
           <Picker.Item
            key={r.id}
            label={r.reto}
            value={r.id}
          />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.buttonGray} onPress={elegirImagen}>
        <Text style={styles.buttonText}>Subir foto de evidencia</Text>
      </TouchableOpacity>
      {imagen && <Image source={{ uri: imagen }} style={styles.image} />}

      <TouchableOpacity style={styles.buttonGray} onPress={obtenerUbicacion}>
        <Text style={styles.buttonText}>Obtener ubicación actual</Text>
      </TouchableOpacity>
      {ubicacion && (
        <Text style={styles.locationText}>
          Latitud: {ubicacion.latitude.toFixed(4)} — Longitud: {ubicacion.longitude.toFixed(4)}
        </Text>
      )}

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Comentario (opcional)"
        value={comentario}
        onChangeText={setComentario}
        multiline
      />

      <TouchableOpacity
        style={[styles.buttonGray, { backgroundColor: '#333' }]}
        onPress={enviarParticipacion}
      >
        <Text style={[styles.buttonText, { color: 'white' }]}>
          Enviar participación
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'white' },
  wrapper: {
    width: 270,
    alignSelf: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
  },
  buttonGray: {
    width: 270,
    alignSelf: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  buttonText: { textAlign: 'center', color: '#333', fontSize: 16 },
  image: { width: 200, height: 200, alignSelf: 'center', marginVertical: 10 },
  input: {
    width: 270,
    alignSelf: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  locationText: { textAlign: 'center', marginBottom: 10, fontStyle: 'italic' },
});

export default ParticipacionReto;