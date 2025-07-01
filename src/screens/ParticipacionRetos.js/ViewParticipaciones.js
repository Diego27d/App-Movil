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

const ViewParticipaciones = ({ navigation }) => {
  const [participaciones, setParticipaciones] = useState([]);

  
  useEffect(() => {
    const fetchParticipaciones = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys(); // Obtiene todas las claves 
        const partKeys = keys.filter((k) => k.startsWith('participacion_')); // Filtra las claves que comienzan con "participacion_"

        if (partKeys.length === 0) { // Si no hay participaciones registradas
          Alert.alert(
            'Mensaje',
            '¡No hay participaciones registradas!',
            [{ text: 'OK', onPress: () => navigation.goBack() }], //Si no hay participaciones muestra un mensaje y vuelve a la pantalla anterior
            { cancelable: false }
          );
          return;
        }

       
        const storedPairs = await AsyncStorage.multiGet(partKeys); // Obtiene los valores de las claves filtradas
        let lista = storedPairs.map(([_, value]) => JSON.parse(value)); // Convierte los valores de string a objetos

        const rawRetos = await AsyncStorage.getItem('retos'); 
        const retosArray = rawRetos ? JSON.parse(rawRetos) : []; // Obtiene los retos guardados y los convierte a un array de objetos
        const retoNombre = {};
        retosArray.forEach((r) => {
          retoNombre[r.id ?? r.reto ?? r.nombre] = r.reto ?? r.nombre; // Crea un objeto con los nombres de los retos
        });

        lista = lista.map((p) => ({
          ...p,
          retoNombre: retoNombre[p.retoId] || p.retoId,
        }));

        lista.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)); // Ordena las participaciones por fecha de forma descendente

        setParticipaciones(lista);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'No se pudieron cargar las participaciones.');
      }
    };

    fetchParticipaciones();
  }, [navigation]);


  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={() => navigation.navigate('DetalleParticipacion', { participacion: item })} // Navega a la pantalla de detalle de la participación
    >
      <View style={styles.row}>
        <MyText text="Reto:" style={styles.label} />
        <MyText text={item.retoNombre} style={styles.value} />
      </View>

      <View style={styles.row}>
        <MyText text="Fecha:" style={styles.label} />
        <MyText
          text={new Date(item.fecha).toLocaleDateString()}
          style={styles.value}
        />
      </View>

      <View style={styles.row}>
        <MyText text="Estado:" style={styles.label} />
        <MyText text={item.estado} style={styles.value} />
      </View>

      {item.comentario ? (
        <View style={styles.row}>
          <MyText text="Comentario:" style={styles.label} />
          <MyText text={item.comentario} style={styles.value} />
        </View>
      ) : null}

      {item.imagen ? (
        <Image source={{ uri: item.imagen }} style={styles.thumb} />
      ) : null}
    </TouchableOpacity>
  );


  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={participaciones}
        keyExtractor={(item) => `${item.retoId}_${item.fecha}`} // Usa claves unicas para cada participación para evitar duplicados
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

export default ViewParticipaciones;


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
