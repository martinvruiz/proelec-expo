import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import FormInput from "../components/FormInput";
import { useState } from "react";

const Contacto = () => {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [message, setMessage] = useState("");

  const handleFormSubmit = () => {
    if (!name || !mail || !message) {
      alert("Por favor, completa todos los campos del formulario.");
      return;
    }
    console.log(name, mail, message);
    alert("Formulario enviado");
    setMail("");
    setMessage("");
    setName("");
  };

  const handleWppPress = () => {
    const phoneNumber = "5491161305991";
    const url = `whatsapp://send?phone=${phoneNumber}`;
    Linking.openURL(url).catch(() => {
      alert("Asegúrate de tener WhatsApp instalado en tu dispositivo");
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Contacto</Text>
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Text style={{ fontWeight: "500", fontSize: 16 }}>Nombre</Text>
          <FormInput
            value={name}
            onChangeText={setName}
            style={{ height: 40 }}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={{ fontWeight: "500", fontSize: 16 }}>Email</Text>
          <FormInput
            value={mail}
            onChangeText={setMail}
            style={{ height: 40 }}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={{ fontWeight: "500", fontSize: 16 }}>Mensaje</Text>
          <FormInput
            value={message}
            onChangeText={setMessage}
            style={{ height: 100 }}
          />
        </View>
        <TouchableOpacity style={styles.formButton} onPress={handleFormSubmit}>
          <Text
            style={{
              color: "#fff",
              textAlign: "center",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            Enviar
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.wppButton} onPress={handleWppPress}>
          <Text
            style={{
              color: "#fff",
              textAlign: "center",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            Whatsapp
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#0F1B2B",
  },
  formContainer: {
    marginTop: 30,
    width: 300,
    alignItems: "center",
  },
  inputContainer: {
    marginVertical: 10,
  },
  formButton: {
    marginTop: 10,
    backgroundColor: "#0F1B2B",
    padding: 10,
    borderRadius: 5,
    width: 300,
  },
  wppButton: {
    marginTop: 10,
    backgroundColor: "#25D366",
    padding: 10,
    borderRadius: 5,
    width: 300,
  },
});

export default Contacto;
