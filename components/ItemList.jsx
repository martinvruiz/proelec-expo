import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Linking,
  StyleSheet,
} from "react-native";

const ItemList = ({ item }) => {
  const handlePress = () => {
    Linking.openURL(item.link);
  };
  return (
    <TouchableOpacity style={styles.item} onPress={handlePress}>
      <Image
        source={{ uri: item.logo }}
        width={300}
        height={100}
        resizeMode="contain"
      />
      <Text style={styles.label}>{item.title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  item: {
    backgroundColor: "#fff",
    borderColor: "#0F1B2B",
    borderWidth: 2,
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
  },
  label: {
    color: "#0F1B2B",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default ItemList;
