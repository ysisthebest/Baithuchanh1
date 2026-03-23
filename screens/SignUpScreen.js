import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
} from "react-native";
import CustomButton from "../components/CustomButton";
import { Ionicons } from "@expo/vector-icons";

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(null);
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);

  // 🔥 check email
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  return (
    <View style={styles.container}>
      
      {/* BACK */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>

      {/* LOGO */}
      <Image
        source={require("../assets/icon/carrot-icon.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* TITLE */}
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.sub}>Enter your details to continue</Text>

      {/* NAME */}
      <Text style={styles.label}>Name</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      {/* EMAIL */}
      <Text style={styles.label}>Email</Text>
      <View
        style={[
          styles.inputBox,
          {
            borderColor:
              email.length === 0
                ? "#ddd"
                : emailValid
                ? "green"
                : "red",
          },
        ]}
      >
        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailValid(isValidEmail(text));
          }}
          style={styles.input}
        />

        {/* ICON */}
        {email.length > 0 && (
          <Ionicons
            name={emailValid ? "checkmark-circle" : "close-circle"}
            size={20}
            color={emailValid ? "green" : "red"}
          />
        )}
      </View>

      {/* PASSWORD */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secure}
          style={styles.input}
        />

        <TouchableOpacity onPress={() => setSecure(!secure)}>
          <Ionicons
            name={secure ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* POLICY */}
      <Text style={styles.policy}>
        By continuing you agree to our{" "}
        <Text style={styles.link}>Terms</Text> &{" "}
        <Text style={styles.link}>Privacy Policy</Text>
      </Text>

      {/* BUTTON */}
      <View style={{ marginTop: 20 }}>
        <CustomButton title="Sign Up" />
      </View>

      {/* LOGIN */}
      <View style={styles.bottom}>
        <Text>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.login}>Log In</Text>
        </TouchableOpacity>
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

  logo: {
    width: 60,
    height: 60,
    alignSelf: "center",
    marginVertical: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
  },

  sub: {
    color: "#777",
    marginBottom: 20,
  },

  label: {
    marginTop: 15,
    marginBottom: 5,
    color: "#888",
  },

  inputBox: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  input: {
    flex: 1,
    fontSize: 16,
  },

  policy: {
    marginTop: 15,
    color: "#777",
    fontSize: 12,
  },

  link: {
    color: "#53B175",
    fontWeight: "bold",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  login: {
    color: "#53B175",
    fontWeight: "bold",
  },
});