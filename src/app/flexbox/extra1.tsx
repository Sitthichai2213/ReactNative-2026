
import React from "react";
import { StyleSheet, View } from "react-native";

export default function Extra1() {
  return (
    <View style={styles.container}>

      <View style={styles.top} />

      <View style={styles.bottom}>

        <View style={styles.left} />

        <View style={styles.right}>

          <View style={styles.red} />

          <View style={styles.bottomRow}>
            <View style={styles.yellow} />
            <View style={styles.red} />
          </View>

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  top: {
    flex: 1,
    backgroundColor: "#FFEBB6",
  },
  bottom: {
    flex: 2,
    flexDirection: "row",
  },
  left: {
    flex: 1,
    backgroundColor: "#8BD7B1",
  },
  right: {
    flex: 2,
    flexDirection: "column",
  },
  red: {
    flex: 1,
    backgroundColor: "#FE706E",
  },
  bottomRow: {
    flex: 1,
    flexDirection: "row",
  },
  yellow: {
    flex: 1,
    backgroundColor: "#FFCB65",
  },
});
