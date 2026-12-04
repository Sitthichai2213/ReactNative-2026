
import { router, Stack } from "expo-router";
import React from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const reviews = [
  {
    id: 1,
    name: "Grigoriy Kozhukhov",
    title: "Nice Place",
    date: "Jun 2018",
    image: "https://i.pravatar.cc/100?img=12",
    description:
      "Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in Tokyo. Located in one of the uprising areas of Tokyo",
  },
  {
    id: 2,
    name: "Ea Tipene",
    title: "Great for families",
    date: "Jun 2018",
    image: "https://i.pravatar.cc/100?img=47",
    description:
      "Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in Tokyo. Located in one of the uprising areas of Tokyo",
  },
];

const ratings = [
  { star: 5, percent: 5 },
  { star: 4, percent: 5 },
  { star: 3, percent: 35 },
  { star: 2, percent: 42 },
  { star: 1, percent: 10 },
];

export default function Review() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Reviews</Text>

          <TouchableOpacity
            onPress={() => Alert.alert("Replay")}
          >
            <Text style={styles.replay}>Replay</Text>
          </TouchableOpacity>
        </View>

        {/* Rating Summary */}
        <View style={styles.ratingContainer}>

          <View style={styles.scoreContainer}>
            <Text style={styles.score}>4.7</Text>
            <Text style={styles.outOf}>out of 5</Text>
          </View>

          <View style={styles.chartContainer}>
            {ratings.map((item) => (
              <View key={item.star} style={styles.chartRow}>

                <Text style={styles.grayStars}>
                  {"★".repeat(item.star)}
                </Text>

                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${item.percent}%` },
                    ]}
                  />
                </View>

              </View>
            ))}

            <Text style={styles.totalRatings}>
              25 Ratings
            </Text>
          </View>

        </View>

        {/* Review Cards */}
        {reviews.map((item) => (
          <View key={item.id} style={styles.reviewCard}>

            <View style={styles.reviewHeader}>
              <Image
                source={{ uri: item.image }}
                style={styles.profileImage}
              />

              <View style={styles.userInfo}>
                <Text style={styles.userName}>
                  {item.name}
                </Text>

                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.yellowStars}>
                    ★★★★
                  </Text>
                  <Text style={styles.emptyStar}>☆</Text>
                </View>
              </View>

              <Text style={styles.date}>
                {item.date}
              </Text>
            </View>

            <Text style={styles.reviewTitle}>
              {item.title}
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

          </View>
        ))}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  back: {
    fontSize: 26,
    color: "#e76f51",
    fontWeight: "bold",
  },

  headerTitle: {
    fontSize: 16,
    color: "#333333",
  },

  replay: {
    fontSize: 14,
    color: "#e76f51",
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginVertical: 10,
  },

  scoreContainer: {
    flex: 1,
    alignItems: "center",
  },

  score: {
    fontSize: 42,
    color: "#e76f51",
  },

  outOf: {
    fontSize: 13,
    color: "#888888",
  },

  chartContainer: {
    flex: 2,
  },

  chartRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 1,
  },

  grayStars: {
    width: 55,
    textAlign: "right",
    fontSize: 10,
    color: "#999999",
    marginRight: 8,
  },

  barBackground: {
    flex: 1,
    height: 3,
    backgroundColor: "#eeeeee",
    borderRadius: 3,
  },

  barFill: {
    height: 3,
    backgroundColor: "#e76f51",
    borderRadius: 3,
  },

  totalRatings: {
    textAlign: "right",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 5,
  },

  reviewCard: {
    backgroundColor: "#f5f5f5",
    borderRadius: 5,
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
  },

  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  userInfo: {
    flex: 1,
    marginLeft: 8,
  },

  userName: {
    fontSize: 14,
    fontWeight: "bold",
  },

  yellowStars: {
    fontSize: 14,
    color: "#ffc107",
  },

  emptyStar: {
    fontSize: 14,
    color: "#999999",
  },

  date: {
    fontSize: 10,
    color: "#aaaaaa",
  },

  reviewTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 8,
    marginBottom: 5,
  },

  description: {
    fontSize: 12,
    color: "#999999",
    lineHeight: 16,
  },
});
