import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function VerificationScreen({ navigation }) {
  const [code, setCode] = useState("");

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
        <Text style={styles.title}>Enter your 4-digit code</Text>

        {/* LABEL */}
        <Text style={styles.label}>Code</Text>

        {/* INPUT + DISPLAY */}
        <View style={{ marginTop: 10 }}>

          {/* INPUT THẬT (ẨN NHẸ NHƯNG BẤM ĐƯỢC) */}
          <TextInput
            value={code}
            onChangeText={(text) => {
              const clean = text.replace(/[^0-9]/g, "").slice(0, 4);
              setCode(clean);
            }}
            keyboardType="number-pad"
            maxLength={4}
            style={styles.realInput}
          />

          {/* HIỂN THỊ 4 VỊ TRÍ */}
          <View style={styles.displayRow}>
            {[0, 1, 2, 3].map((i) => (
              <Text key={i} style={styles.digit}>
                {code[i] ? code[i] : "-"}
              </Text>
            ))}
          </View>

          {/* GẠCH DƯỚI */}
          <View style={styles.line} />

        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity>
            <Text style={styles.resend}>Resend Code</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => navigation.navigate("Location")}
          >
            <Text style={styles.nextText}>›</Text>
          </TouchableOpacity>
        </View>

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

  // INPUT ẨN NHƯNG CLICK ĐƯỢC
  realInput: {
    position: "absolute",
    width: "100%",
    height: 50,
    opacity: 0,
  },

  // HIỂN THỊ 4 KÝ TỰ
displayRow: {
  flexDirection: "row",
  justifyContent: "flex-start", // 👈 quan trọng
},

  digit: {
    fontSize: 28,
    width: 40,
    textAlign: "center",
  },

  line: {
    height: 1,
    backgroundColor: "#ddd",
    marginTop: 5,
  },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  resend: {
    color: "#53B175",
    fontWeight: "bold",
  },

  nextBtn: {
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