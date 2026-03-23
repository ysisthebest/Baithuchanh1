import React from "react";
import { TouchableOpacity, Text, StyleSheet, Image, View } from "react-native";

export default function CustomButton({ title, onPress, color, icon }) {
  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: color || "#53B175" }]}
      onPress={onPress}
    >
      <View style={styles.row}>
        {icon && <Image source={icon} style={styles.icon} />}
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginVertical: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
    resizeMode: "contain",
  },

  text: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});