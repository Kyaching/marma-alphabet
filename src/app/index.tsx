import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constants/colors";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headingTxtStyle}>মারমা বর্ণমালা</Text>
      <View style={styles.buttoncontainer}>
        <Link href="/alphabets" push asChild>
          <TouchableOpacity style={styles.buttonStyle}>
            <Text style={styles.btnTxtStyle}>বর্ণমালা</Text>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity style={styles.buttonStyle}>
          <Text style={styles.btnTxtStyle}>সংখ্যা</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  buttoncontainer: {
    flex: 1,
    justifyContent: "center",
    gap: 20,
  },
  buttonStyle: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: COLORS.secondary,
  },
  headingTxtStyle: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  btnTxtStyle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
});
