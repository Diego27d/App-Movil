import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";
import MyButton from "../../components/MyButton";

const HomePanel = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <View style={styles.generalView}>
          <ScrollView>
            <MyButton
              title="Usuarios"
              btnColor="green"
              btnIcon="plus-circle"
              customPress={() => navigation.navigate("UserList")}
            />
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomePanel;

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
