import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import CustomButton from "../components/CustomButton";
import { Ionicons } from "@expo/vector-icons";

export default function SelectLocationScreen({ navigation }) {
  const [zone, setZone] = useState("");
  const [area, setArea] = useState("");

  return (
    <View style={styles.container}>
      
      {/* BACK */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>

      {/* IMAGE */}
      <Image
        source={require("../assets/icon/location-icon.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* TITLE */}
      <Text style={styles.title}>Select Your Location</Text>
      <Text style={styles.sub}>
        Switch on your location to stay in tune with what’s happening in your area
      </Text>

      {/* ZONE */}
      <Text style={styles.label}>Your Zone</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your zone"
          value={zone}
          onChangeText={setZone}
          style={styles.input}
        />
        <Ionicons name="chevron-down" size={20} color="#999" />
      </View>

      {/* AREA */}
      <Text style={styles.label}>Your Area</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your area"
          value={area}           // ✅ FIX
          onChangeText={setArea} // ✅ FIX
          style={styles.input}
        />
        <Ionicons name="chevron-down" size={20} color="#999" />
      </View>

      {/* BUTTON */}
      <View style={{ marginTop: 30 }}>
        <CustomButton
          title="Submit"
          onPress={() => navigation.navigate("Login")} // ✅ FIX
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  back: {
    fontSize: 30,
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: 200,
    marginBottom: 10,
    marginTop: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  sub: {
    textAlign: "center",
    color: "#777",
    marginBottom: 40,
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    color: "#888",
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
});