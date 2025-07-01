import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";

import MyButton from "../../components/MyButton";

const HomeUser = ({ navigation }) => {
    return (
        <SafeAreaView style={ styles.container }>
            <View style={ styles.viewContainer }>
                <View style={ styles.generalView }>
                    <View style={ styles.generalView }>
                        <ScrollView>
                            <MyButton
                            title="Registro de Usuarios"
                            btnColor="green"
                            btnIcon="user-plus"
                            customPress={() => navigation.navigate("RegisterUser")}
                            />
                            <MyButton
                            title="Actualizar Usuario"
                            btnColor="blue"
                            btnIcon="user-circle"
                            customPress={() => navigation.navigate("UpdateUser")}
                            />
                            <MyButton
                            title="Ver Usuario"
                            btnColor="gray"
                            btnIcon="user"
                            customPress={() => navigation.navigate("ViewUser")}
                            />
                            <MyButton
                            title="Borrar Usuario"
                            btnColor="red"
                            btnIcon="user-times"
                            customPress={() => navigation.navigate("DeleteUser")}
                            />
                            <MyButton
                            title="Ver todos los Usuarios"
                            btnColor="orange"
                            btnIcon="users"
                            customPress={() => navigation.navigate("ViewAllUsers")}
                            />
                        </ScrollView>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default HomeUser;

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
