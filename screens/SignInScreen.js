import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
} from "react-native";
import CustomButton from "../components/CustomButton";
import { TouchableOpacity } from "react-native";

export default function SignInScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
<View style={styles.imageWrapper}>
  <Image
    source={require("../assets/image/signin-image.png")}
    style={styles.image}
    resizeMode="cover"
  />

  {/* ICON ĐÈ LÊN */}
  <Image
    source={require("../assets/icon/logo-nectar.png")}
    style={styles.overlayIcon}
  />
</View>
      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Get your groceries{"\n"}with nectar
        </Text>
<TouchableOpacity onPress={() => navigation.navigate("Number")}>
  <View style={styles.inputRow}>
    <Image source={require("../assets/icon/flag-icon.png")} style={styles.flag} />
    <Text style={styles.code}>+880</Text>
  </View>
</TouchableOpacity>
        <View style={styles.line} />

        <Text style={styles.or}>Or connect with social media</Text>

        {/* BUTTON */}
        <View style={{ marginTop: 20 }}>
<CustomButton
  title="Continue with Google"
  color="#5383EC"
  icon={require("../assets/icon/google-icon.png")}
/>

<CustomButton
  title="Continue with Facebook"
  color="#4A66AC"
  icon={require("../assets/icon/facebook-icon.png")}
/>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
imageWrapper: {
  position: "relative",
},

overlayIcon: {
  position: "absolute",
  top: 45,      // chỉnh vị trí
  left: 290,    // chỉnh vị trí

  width: 80,
  height: 80,

  transform: [{ rotate: "0deg" }], // 👈 xoay 45 độ
},
  image: {
    width: "100%",
    height: 450,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  flag: {
    width: 30,
    height: 20,
    marginRight: 10,
  },

  code: {
    fontSize: 16,
  },

  line: {
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 10,
  },

  or: {
    textAlign: "center",
    color: "#999",
    marginTop: 10,
  },
});