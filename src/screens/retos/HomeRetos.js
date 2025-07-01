import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";

import MyButton from "../../components/MyButton";

const HomeReto = ({ navigation }) => {
    return (
        <SafeAreaView style={ styles.container }>
            <View style={ styles.viewContainer }>
                <View style={ styles.generalView }>
                    <View style={ styles.generalView }>
                        <ScrollView>
                            <MyButton
                            title="Crear Reto"
                            btnColor="green"
                            btnIcon="plus-circle"
                            customPress={() => navigation.navigate("CreateReto")}
                            />
                            <MyButton
                            title="Actualizar Reto"
                            btnColor="blue"
                            btnIcon="edit"
                            customPress={() => navigation.navigate("UpdateReto")}
                            />  
                            <MyButton
                            title="Eliminar Reto"
                            btnColor="red"
                            btnIcon="trash"
                            customPress={() => navigation.navigate("DeleteReto")}
                            />
                            <MyButton
                            title="Ver todos los Retos"
                            btnColor="orange"
                            btnIcon="list"
                            customPress={() => navigation.navigate("ViewAllRetos")}
                            />
                        </ScrollView>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default HomeReto;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    viewContainer: {
        flex: 1,
        backgroundColor: "black",
    },
    generalView: {
        flex: 1,
        justifyContent: "center",
    },
});
