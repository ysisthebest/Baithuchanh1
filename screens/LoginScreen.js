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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
const [emailValid, setEmailValid] = useState(null);
  return (
    <View style={styles.container}>
      
        <Image
  source={require("../assets/icon/carrot-icon.png")}
  style={styles.logo}
  resizeMode="contain"
/>
      {/* TITLE */}
      <Text style={styles.title}>Login</Text>
      <Text style={styles.sub}>Enter your emails and password</Text>

      {/* EMAIL */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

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

        {/* ICON MẮT */}
        <TouchableOpacity onPress={() => setSecure(!secure)}>
          <Ionicons
            name={secure ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* FORGOT */}
      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* BUTTON */}
      <View style={{ marginTop: 20 }}>
        <CustomButton title="Log In" />
      </View>

      {/* SIGN UP */}
      <View style={styles.bottom}>
        <Text>Don’t have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.signup}>Sign Up</Text>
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
logo: {
  width: 60,
  height: 60,
  alignSelf: "center", // 👈 căn giữa
  marginBottom: 50,
  marginTop:50
},
  back: {
    fontSize: 30,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
  },

  sub: {
    color: "#777",
    marginBottom: 20,
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    color: "#888",
  },

  input: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
  },

inputBox: {
  flexDirection: "row",
  alignItems: "center",
  borderBottomWidth: 1,
  borderColor: "#ddd",
  justifyContent: "space-between", // 👈 QUAN TRỌNG
},

  forgot: {
    textAlign: "right",
    marginTop: 10,
    color: "#53B175",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  signup: {
    color: "#53B175",
    fontWeight: "bold",
    fontSize:13
  },
});