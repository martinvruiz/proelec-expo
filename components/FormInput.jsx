import { View, Text, TextInput, StyleSheet } from "react-native";

const FormInput = ({ onChangeText, placeholder, value, style }) => {
  return (
    <View>
      <TextInput
        style={[styles.input, style]}
        onChangeText={onChangeText}
        placeholder={placeholder}
        value={value}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderColor: "#0F1B2B",
    borderWidth: 1,
    paddingHorizontal: 10,
    width: 300,
    marginVertical: 8,
    borderRadius: 5,
  },
});
export default FormInput;
