import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import useMarmaAudio from "@/src/hooks/useMarmaAudio";

const AlphabetScreen = () => {
  const { kagri } = useMarmaAudio();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.buttonStyle}
        onPress={() => {
          kagri.play();
          kagri.seekTo(0);
        }}
      >
        <Text style={styles.btnText}>က</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AlphabetScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    padding: 10,
    justifyContent: "center",
  },
  buttonStyle: {
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red",
    height: 100,
    width: 75,
  },
  btnText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "white",
  },
});
