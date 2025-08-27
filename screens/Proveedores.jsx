import { View, Text, StyleSheet, SafeAreaView, FlatList } from "react-native";
import proveedores from "../data/proveedores.json";
import React from "react";
import ItemList from "../components/ItemList";

const Proveedores = () => {
  const data = proveedores;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Proveedores</Text>
      <View style={styles.listContainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={data}
          renderItem={({ item }) => <ItemList item={item} />}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#d1d1d1ff",
  },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#0F1B2B",
  },
  listContainer: {
    paddingTop: 10,
    paddingBottom: 60,
  },
});

export default Proveedores;
