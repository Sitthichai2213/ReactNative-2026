import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { FontAwesome } from "@expo/vector-icons";

export default function Heartbeat() {
  const [heartbeat, setHeartbeat] = useState(0);

  const onPressHeart = () => {
    setHeartbeat((previous) => previous + 1);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPressHeart}>
        <FontAwesome
          name="heart"
          size={45}
          color="orange"
        />
      </TouchableOpacity>

      <Text style={styles.number}>
        {heartbeat}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 20,
    marginTop: 10,
  },

  number: {
    fontSize: 40,
    color: "black",
  },
});