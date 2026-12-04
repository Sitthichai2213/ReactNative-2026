
import React from "react";
import { StyleSheet, View } from "react-native";

export default function Extra2() {
  return (
    <View style={styles.container}>

      <View style={styles.left} />

      <View style={styles.right}>

        <View style={styles.green} />

        <View style={styles.bottom}>

          <View style={styles.red} />

          <View style={styles.bottomRight}>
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
    flexDirection: "row",
  },
  left: {
    flex: 1,
    backgroundColor: "#FFEBB6",
  },
  right: {
    flex: 3,
    flexDirection: "column",
  },
  green: {
    flex: 1,
    backgroundColor: "#8BD7B1",
  },
  bottom: {
    flex: 2,
    flexDirection: "row",
  },
  red: {
    flex: 1,
    backgroundColor: "#FE706E",
  },
  bottomRight: {
    flex: 2,
    flexDirection: "column",
  },
  yellow: {
    flex: 1,
    backgroundColor: "#FFCB65",
  },
});
