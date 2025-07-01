import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";

import MyButton from "../../components/MyButton";

const HomeParticipaciones = ({ navigation }) => {
    return (
        <SafeAreaView style={ styles.container }>
            <View style={ styles.viewContainer }>
                <View style={ styles.generalView }>
                    <View style={ styles.generalView }>
                        <ScrollView>
                            <MyButton
                            title="Participar"
                            btnColor="green"
                            btnIcon="plus-circle"
                            customPress={() => navigation.navigate("ParticipacionReto")}
                            />
                            <MyButton
                            title="Ver Participaciones"
                            btnColor="blue"
                            btnIcon="eye"
                            customPress={() => navigation.navigate("ViewParticipaciones")}
                            />
                        </ScrollView>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default HomeParticipaciones;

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
