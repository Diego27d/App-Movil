import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";

import MyButton from "../../components/MyButton";

const HomeMaterial = ({ navigation }) => {
    return (
        <SafeAreaView style={ styles.container }>
            <View style={ styles.viewContainer }>
                <View style={ styles.generalView }>
                    <View style={ styles.generalView }>
                        <ScrollView>
                            <MyButton
                            title="Crear Material"
                            btnColor="green"
                            btnIcon="plus-circle"
                            customPress={() => navigation.navigate("CrearMaterial")}
                            />

                            <MyButton
                            title="Ver Materiales"  
                            btnColor="blue"
                            btnIcon="eye"
                            customPress={() => navigation.navigate("ViewMateriales")}
                            />
                           
                        </ScrollView>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default HomeMaterial;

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
