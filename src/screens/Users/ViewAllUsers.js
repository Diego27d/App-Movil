import React, { useState, useEffect } from "react";
import { StyleSheet, View, SafeAreaView, FlatList, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyText from "../../components/MyText";
import { Image } from "react-native";

const ViewAllUsers = ( { navigation } ) => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const keys = await AsyncStorage.getAllKeys();  //Obtiene las claves almacenadas en AsyncStorage
                const result = await AsyncStorage.multiGet(keys);  //Obtiene los valores almacenados en AsyncStorage
                const usersList = result.map(req => JSON.parse(req[1])); //Convierte los valores a objetos JSON
                if(usersList.length > 0){
                    setUsers(usersList);
                }else{
                    Alert.alert(
                        "Mensaje",
                        "No hay usuarios!!!",
                        [{ text: "OK", onPress: () => navigation.navigate("HomeScreen")}], {cancelable: false}
                    );
                }
            }catch(error){
                console.error(error);
                Alert.alert("Error al cargar usuarios!");
            }
        };
        fetchUsers();
    }, []);

    const listItemView = (item) => {
  return (
    <View key={item.userName} style={styles.listItemView}>
         {item.imagen ? (
        <Image
          source={{ uri: item.imagen }}
          style={styles.avatar}
        />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <MyText text="Sin Foto" style={{ color: 'gray' }} />
        </View>
      )}
      <View style={styles.row}>
        <MyText text="Nombre de usuario: " style={styles.label} />
        <MyText text={item.userName} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Edad: " style={styles.label} />
        <MyText text={item.edad} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Zona: " style={styles.label} />
        <MyText text={item.zona} style={styles.value} />
      </View>
      <View style={styles.row}>
        <MyText text="Email de usuario: " style={styles.label} />
        <MyText text={item.email} style={styles.value} />
      </View>
    </View>
  );
};


    return (
        <SafeAreaView style={styles.container}>
            <View>
                <View>     
                    <FlatList
                    contentContainerStyle={{paddingHorizontal: 20}}
                    data={users}
                    keyExtractor={(item) => item.userName}
                    renderItem={({item}) => listItemView(item)}   
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

export default ViewAllUsers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listItemView: {
    backgroundColor: "white",
    margin: 5,
    padding: 10,
    borderRadius: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 2,
  },
  label: {
    fontWeight: "bold",
    marginLeft: 10,
    color: "black",
  },
  value: {
    marginLeft: 5,
    color: "black",
  },
  avatar: { //Foto de cada usuario
  width: 100,
  height: 100,
  borderRadius: 50,
  alignSelf: 'center',
  marginBottom: 10,
},
avatarPlaceholder: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: '#eee',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginBottom: 10,
},

});
  