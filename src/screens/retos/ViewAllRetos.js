import React, { useState, useEffect } from "react";
import {StyleSheet,View,SafeAreaView,FlatList,Alert,TouchableOpacity,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MyText from "../../components/MyText";

const ViewAllRetos = ({ navigation }) => {
  const [retos, setRetos] = useState([]);


useEffect(() => {
  const fetchRetos = async () => {
    try {
      const raw = await AsyncStorage.getItem("retos");
      if (!raw) {
        Alert.alert("Mensaje", "¡No hay retos creados!", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
        return;
      }
      const retosList = JSON.parse(raw);
      setRetos(retosList);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No se pudieron cargar los retos.");
    }
  };

  fetchRetos();
}, [navigation]);


  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.listItemView}
      onPress={() => navigation.navigate("DetalleReto", { reto: item })}
    >
      <View style={styles.row}>
        <MyText text="Nombre: " style={styles.label} />
        <MyText text={item.reto} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Descripción: " style={styles.label} />
        <MyText text={item.descripcion} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Categoría: " style={styles.label} />
        <MyText text={item.categoria} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Puntaje: " style={styles.label} />
        <MyText text={item.puntaje} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Fecha límite: " style={styles.label} />
        <MyText text={item.fechaLimite} style={styles.value} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={retos}
        keyExtractor={(item) => `${item.reto}_${item.fechaLimite}`}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

export default ViewAllRetos;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  listItemView: {
    backgroundColor: "white",
    marginVertical: 5,
    padding: 12,
    borderRadius: 10,
    elevation: 2, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    marginVertical: 2,
    flexWrap: "wrap",
  },
  label: {
    fontWeight: "bold",
    color: "black",
  },
  value: {
    marginLeft: 4,
    color: "black",
    flexShrink: 1,
  },
});
