import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";

export default function NumberScreen({ navigation }) {
  const [phone, setPhone] = useState("");

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.container}>
        
        {/* BACK */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>

        {/* TITLE */}
        <Text style={styles.title}>Enter your mobile number</Text>

        {/* LABEL */}
        <Text style={styles.label}>Mobile Number</Text>

        {/* INPUT */}
        <View style={styles.inputRow}>
          {/* FLAG */}
          <Image
            source={require("../assets/icon/flag-icon.png")}
            style={styles.flag}
          />

          {/* CODE */}
          <Text style={styles.code}>+880</Text>

          {/* INPUT */}
          <TextInput
            placeholder="Enter number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <View style={styles.line} />

        {/* NEXT BUTTON */}
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate("Verification")}
        >
          <Text style={styles.nextText}>›</Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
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
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  label: {
    color: "#888",
    marginBottom: 5,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  flag: {
    width: 30,
    height: 20,
    marginRight: 10,
    resizeMode: "contain",
  },

  code: {
    fontSize: 16,
    marginRight: 10,
  },

  input: {
    fontSize: 16,
    flex: 1,
  },

  line: {
    height: 1,
    backgroundColor: "#ddd",
    marginTop: 5,
  },

  nextBtn: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#53B175",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  nextText: {
    color: "#fff",
    fontSize: 30,
  },
});