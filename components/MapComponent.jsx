import { View, Text, StyleSheet } from "react-native";
import WebView from "react-native-webview";

const MapComponent = () => {
  return (
    <View style={styles.container}>
      <WebView
        source={{
          html: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13132.493245780117!2d-58.50917!3d-34.626324!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc832d5ec4d33%3A0xfa5931c13d589ba2!2sPROELEC.%20MATERIALES%20EL%C3%89CTRICOS!5e0!3m2!1ses!2sar!4v1756321550661!5m2!1ses!2sar" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        }}
        style={{ width: 310, height: 0, backgroundColor: "transparent" }}
      />
      <Text style={styles.title}>Veni a visitarnos!</Text>
      <Text style={styles.text}>Estamos en Av Lope de Vega 1484</Text>
      <Text style={styles.text}>Lunes a viernes de 8 a 18hs</Text>
      <Text style={styles.text}>Tel: 21296077</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0F1B2B",
    alignItems: "center",
    padding: 20,
    borderRadius: 10,
    marginVertical: 5,
    maxHeight: 300,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    paddingVertical: 10,
    color: "#fff",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});

export default MapComponent;
