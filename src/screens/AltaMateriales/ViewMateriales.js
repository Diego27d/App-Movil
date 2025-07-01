import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  FlatList,
  Alert,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyText from '../../components/MyText';

const ViewMateriales = ({ navigation }) => {
  const [materiales, setMateriales] = useState([]);

  useEffect(() => {
    const fetchMateriales = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys(); // Obtiene todas las claves de AsyncStorage
        const matKeys = keys.filter((k) => k.startsWith('material_')); // Filtra las claves que comienzan con "material_"

        if (matKeys.length === 0) { // Si no hay materiales registrados
          Alert.alert(
            'Mensaje',
            '¡No hay materiales registrados!',
            [{ text: 'OK', onPress: () => navigation.goBack() }], 
            { cancelable: false }
          );
          return;
        }

        const storedPairs = await AsyncStorage.multiGet(matKeys); // Obtiene los valores de las claves filtradas
        const lista = storedPairs.map(([_, value]) => JSON.parse(value)); // Convierte los valores de string a objetos
        
        setMateriales(lista);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'No se pudieron cargar los materiales.');
      }
    };

    fetchMateriales();
  }, [navigation]);

  const renderItem = ({ item }) => ( // Renderiza cada material en una tarjeta
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={() => {}} 
    >
      <View style={styles.row}>
        <MyText text="Nombre:" style={styles.label} />
        <MyText text={item.Nombre} style={styles.value} />
      </View>

      <View style={styles.row}>
        <MyText text="Categoría:" style={styles.label} />
        <MyText text={item.categoria} style={styles.value} />
      </View>

      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.thumb} />
      ) : null}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={materiales}
        keyExtractor={(item, index) => `${item.Nombre}_${index}`} // Usa el nombre del material y el índice como clave única
        renderItem={renderItem} // Renderiza cada material con el componente renderItem
        contentContainerStyle={styles.listContent}  
      />
    </SafeAreaView>
  );
};

export default ViewMateriales;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  card: {
    backgroundColor: 'white',
    marginVertical: 6,
    padding: 12,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 2,
  },
  label: {
    fontWeight: 'bold',
    color: 'black',
  },
  value: {
    marginLeft: 4,
    color: 'black',
    flexShrink: 1,
  },
  thumb: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
});
