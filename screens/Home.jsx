import {
  Text,
  StyleSheet,
  Platform,
  StatusBar,
  SafeAreaView,
  View,
  ScrollView,
} from "react-native";
import MapComponent from "../components/MapComponent";

const Home = () => {
  return (
    <SafeAreaView
      style={{ ...styles.container, flex: 1, alignItems: "center" }}
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Proelec</Text>
        <Text style={styles.text}>Tu casa de electricidad de confianza</Text>
        <View style={{ padding: 20, flex: 1, alignItems: "center" }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              paddingVertical: 10,
              color: "#0F1B2B",
            }}
          >
            ¿Porqué elegirnos?
          </Text>
          <View style={styles.component}>
            <Text style={styles.titleComponent}>
              Hace mas de 20 años presentes
            </Text>
            <Text style={styles.textComponent}>
              A lo largo de nuestra trayectoria, nos consolidamos como una
              referencia en materiales eléctricos, brindando calidad, confianza
              y experiencia.
            </Text>
          </View>
          <View style={styles.component}>
            <Text style={styles.titleComponent}>Atención personalizada</Text>
            <Text style={styles.textComponent}>
              Entendemos las necesidades de cada cliente, ofreciendo soluciones
              a medida con trato cercano, ágil y profesional. En PROELEC, tu
              proyecto importa tanto como a vos.
            </Text>
          </View>
          <View style={styles.component}>
            <Text style={styles.titleComponent}>Calidad y compromiso</Text>
            <Text style={styles.textComponent}>
              Trabajamos con primeras marcas y materiales certificados para
              garantizar instalaciones seguras y duraderas. Elegirnos es apostar
              por la calidad y la tranquilidad de estar bien asesorado.
            </Text>
          </View>
          <View>
            <MapComponent />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d1d1d1ff",
    alignItems: "center",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#0F1B2B",
    padding: 20,
    textAlign: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000ff",
    textAlign: "center",
  },
  component: {
    backgroundColor: "#0F1B2B",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 10,
    marginVertical: 5,
  },
  textComponent: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  titleComponent: {
    fontSize: 18,
    fontWeight: "bold",
    paddingBottom: 10,
    color: "#fff",
  },
});

export default Home;
