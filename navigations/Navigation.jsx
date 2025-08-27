import { NavigationContainer } from "@react-navigation/native";
import BottomTabNav from "./BottomTabNav";
import { StyleSheet } from "react-native";

const Navigation = () => {
  return (
    <NavigationContainer styles={styles.container}>
      <BottomTabNav />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#114ebeff",
  },
});
export default Navigation;
