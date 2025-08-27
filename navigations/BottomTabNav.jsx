import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Platform } from "react-native";
import Home from "../screens/Home";
import Proveedores from "../screens/Proveedores";
import Contacto from "../screens/Contacto";

const BottomTabNav = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: Platform.OS === "android" ? 80 : 100,
          backgroundColor: "#0F1B2B",
          justifyContent: "center",
          flexDirection: "row",
        },
      }}
      initialRouteName="Home"
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: "Inicio",
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: "bold",
            color: "#ffffff",
          },
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="Proveedores"
        component={Proveedores}
        options={{
          tabBarLabel: "Proveedores",
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: "bold",
            color: "#ffffff",
          },
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="Contacto"
        component={Contacto}
        options={{
          tabBarLabel: "Contacto",
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: "bold",
            color: "#ffffff",
          },
          tabBarIcon: () => null,
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNav;
