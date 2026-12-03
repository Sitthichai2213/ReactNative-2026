import { Link } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const exercises = [
    "ex01", "ex02", "ex03", "ex04", "ex05", "ex06",
    "ex07", "ex08", "ex09", "ex10", "ex11", "ex12",
  ];

  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.container}>

        {exercises.map((ex) => (
          <Link
            key={ex}
            href={`/flexbox/${ex}` as any}
            style={styles.link}
          >
            <Text style={styles.linkText}>
              {ex.toUpperCase()}
            </Text>
          </Link>
        ))}

        {/* Resort Quiz */}
        <Link href={"/resort" as any} style={styles.link}>
          <Text style={styles.linkText}>RESORT</Text>
        </Link>

        {/* Week 5 - Health Quiz */}
        <Link href={"/health" as any} style={styles.link}>
          <Text style={styles.linkText}>
            WEEK 5 - HEALTH
          </Text>
        </Link>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  link: {
    margin: 8,
    padding: 12,
    width: 200,
    backgroundColor: "#2196F3",
    borderRadius: 5,
    textAlign: "center",
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});