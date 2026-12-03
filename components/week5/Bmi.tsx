import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("0");
  const [description, setDescription] = useState("-");

  const onPressButton = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      Alert.alert("กรุณากรอกน้ำหนักและส่วนสูงให้ถูกต้อง");
      return;
    }

    let output = w / (h / 100 * h / 100);

    setBmi(output.toFixed(2));

    if (output < 18.5) {
      setDescription("Underweight");
    } else if (output < 25) {
      setDescription("Normal");
    } else if (output < 30) {
      setDescription("Overweight");
    } else if (output < 35) {
      setDescription("Obese");
    } else {
      setDescription("Extremely Obese");
    }
  };

  return (
    <View>
      <Text style={styles.name}>
        สิทธิชัย สีสัน
      </Text>

      <Text style={styles.studentNumber}>
        หมายเลขนักศึกษา: 67122420002
      </Text>

      {/* Weight */}
      <View style={styles.inputBox}>
        <Text style={styles.label}>Weight (kg.)</Text>

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Input your weight"
          value={weight}
          onChangeText={(text) => setWeight(text)}
        />
      </View>

      {/* Height */}
      <View style={styles.inputBox}>
        <Text style={styles.label}>Height (cm.)</Text>

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Input your height"
          value={height}
          onChangeText={(text) => setHeight(text)}
        />
      </View>

      {/* BMI Result */}
      <View style={styles.resultRow}>
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>{bmi}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.description}>
            {description}
          </Text>
        </View>
      </View>

      {/* Calculate Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={onPressButton}
      >
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: "bold",
  },

  studentNumber: {
    fontSize: 17,
    textAlign: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  inputBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    height: 100,
    justifyContent: "space-around",
    marginTop: 20,
  },

  label: {
    fontSize: 18,
  },

  input: {
    fontSize: 20,
    color: "black",
  },

  resultRow: {
    flexDirection: "row",
    marginVertical: 20,
    gap: 15,
  },

  resultBox: {
    backgroundColor: "white",
    flex: 1,
    borderRadius: 10,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },

  resultText: {
    fontSize: 28,
  },

  description: {
    fontSize: 20,
    textAlign: "center",
  },

  button: {
    backgroundColor: "blue",
    borderRadius: 30,
    padding: 15,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 20,
    color: "white",
  },
});