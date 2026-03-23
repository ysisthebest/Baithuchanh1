import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  StatusBar,
} from "react-native";
import CustomButton from "../components/CustomButton";
import { Image } from "react-native";
export default function OnboardingScreen({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/image/onboarding-image.jpg")} // 👈 ảnh bạn bỏ vào đây
      style={styles.container}
      resizeMode="cover"
        imageStyle={{
    resizeMode: "cover",
    left: -200, // 👈 kéo ảnh qua phải (tùy chỉnh)
  }}

    >
      <StatusBar barStyle="light-content" />

      {/* overlay tối nhẹ cho chữ nổi */}
      <View style={styles.overlay} />

      {/* content */}
      <View style={styles.content}>
        <Image
  source={require("../assets/icon/icon-carrot.png")} // 👈 sửa đúng path
  style={styles.icon}
/>

        <Text style={styles.title}>
          Welcome{"\n"}to our store
        </Text>

        <Text style={styles.sub}>
          Get your groceries in as fast as one hour
        </Text>

        <CustomButton
          title="Get Started"
          onPress={() => navigation.navigate("SignIn")}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)", // 👈 làm tối ảnh
  },

  content: {
    padding: 20,
    marginBottom: 40,
  },

  icon: {
    fontSize: 30,
    textAlign: "center",
    marginBottom: 10,
     alignSelf: "center"
  },

  title: {
    fontSize: 45,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

  sub: {
    color: "#ddd",
    textAlign: "center",
    marginVertical: 10,
  },
});