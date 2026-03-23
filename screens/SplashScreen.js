import React, { useEffect } from "react";
import { View, Text, StyleSheet, StatusBar, Image } from "react-native";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace("Onboarding"); // 👈 chuyển sang onboarding
    }, 2000); // 2 giây
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.logoRow}>
        <Image
          source={require("../assets/icon/icon-carrot.png")}
          style={styles.icon}
          resizeMode="contain"
        />

        <View style={styles.textBox}>
          <Text style={styles.title}>nectar</Text>
          <Text style={styles.sub}>online groceries</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#53B175",
    justifyContent: "center",
    alignItems: "center",
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 50,
    height: 50, // 👉 chỉnh chỗ này để bằng 2 dòng text
    marginRight: 10,
  },

  textBox: {
    justifyContent: "center",
  },

  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
  },

  sub: {
    fontSize: 12,
    color: "#fff",
    letterSpacing: 1,
  },
});