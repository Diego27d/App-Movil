import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { BarChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function UserDetalles({ route }) {
  const { user } = route.params;

  const getLevel = () => {
    const p = parseInt(user.points) || 0; //Inicia los puntajes en 0
    if (p >= 1000) return "Salvador del Planeta 🌍"; //Niveles/Rangos al participar en los retos
    if (p >= 200) return "Maestro 🌿";
    if (p >= 100) return "Explorador 🌱";
    return "Aprendiz 🌱";
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profile}>
        <Image
          source={{ uri: user.image || "https://via.placeholder.com/100" }} //Imagen predeterminada si no hay imagen
          style={styles.image}
        />
        <Text style={styles.name}>{user.userName}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Correo:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>Edad:</Text>
        <Text style={styles.value}>{user.edad}</Text>

        <Text style={styles.label}>Barrio:</Text>
        <Text style={styles.value}>{user.zona}</Text>

        <Text style={styles.label}>Nivel:</Text>
        <Text style={styles.value}>{getLevel()}</Text>

        <Text style={styles.label}>Puntos:</Text>
        <Text style={styles.value}>{user.points || 0}</Text>

        <Text style={styles.label}>Retos completados:</Text>
        <Text style={styles.value}>
          {user.completedChallenges?.length || 0} 
        </Text>
      </View>

      <Text style={styles.chartTitle}>Participación Semanal</Text>
      <BarChart
        data={{
          labels: ["L", "M", "X", "J", "V", "S", "D"], //Los dias de la semana
          datasets: [{ data: user.weeklyData || [0, 0, 0, 0, 0, 0, 0] }], //Los datos semanales de participacion , inician en 0 si no hay datos
        }}
        width={screenWidth - 32}  //Diseño de los graficos 
        height={220}
        yAxisLabel=""
        chartConfig={{
          backgroundColor: "#e0f7fa", 
          backgroundGradientFrom: "#b2ebf2", 
          backgroundGradientTo: "#4dd0e1", 
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 96, 100, ${opacity})`, 
        }}
        style={{ marginVertical: 16, borderRadius: 16 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  profile: { alignItems: "center", marginBottom: 20 },
  image: { width: 100, height: 100, borderRadius: 50 },
  name: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  infoBox: {
    backgroundColor: "#e0f2f1",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  label: { fontSize: 16, color: "#00695c", marginTop: 8 },
  value: { fontSize: 18, fontWeight: "bold" },
  chartTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#004d40",
    marginBottom: 10,
    textAlign: "center",
  },
});
