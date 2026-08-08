import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DayPlan } from "../data/plan";
import { colors } from "../theme";
import ProgressBar from "./ProgressBar";

type Props = {
  day: DayPlan;
  done: number;
  total: number;
  carriedCount: number;
  isToday: boolean;
  isPast: boolean;
  onPress: () => void;
};

export default function DayCard({
  day,
  done,
  total,
  carriedCount,
  isToday,
  isPast,
  onPress,
}: Props) {
  const complete = total > 0 && done === total;
  const dayNum = day.dayLabel.split("-")[0];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        isToday && styles.cardToday,
        pressed && { opacity: 0.85 },
      ]}
    >
      <View
        style={[
          styles.dateBox,
          isToday && styles.dateBoxToday,
          complete && styles.dateBoxDone,
        ]}
      >
        <Text
          style={[styles.dateNum, (isToday || complete) && styles.dateNumLight]}
        >
          {dayNum}
        </Text>
        <Text
          style={[styles.dateWd, (isToday || complete) && styles.dateWdLight]}
        >
          {day.weekday}
        </Text>
      </View>

      <View style={styles.middle}>
        <View style={styles.topRow}>
          <Text style={styles.title}>{day.dayLabel}</Text>
          {isToday ? (
            <View style={styles.todayPill}>
              <Text style={styles.todayPillText}>TODAY</Text>
            </View>
          ) : null}
          {carriedCount > 0 ? (
            <View style={styles.carriedPill}>
              <Ionicons
                name="return-up-forward"
                size={10}
                color={colors.amber}
              />
              <Text style={styles.carriedPillText}>
                +{carriedCount} carried
              </Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.sub}>
          {total} tasks · {done} done
          {isPast && !complete ? " · incomplete" : ""}
        </Text>
        <View style={{ marginTop: 8 }}>
          <ProgressBar
            progress={total ? done / total : 0}
            color={complete ? colors.green : colors.primary}
            height={6}
          />
        </View>
      </View>

      <View style={styles.right}>
        {complete ? (
          <Ionicons
            name="checkmark-circle"
            size={24}
            color={colors.green}
          />
        ) : (
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#C4C9D6"
          />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  cardToday: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  dateBox: {
    width: 52,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#F0F1F8",
    alignItems: "center",
    justifyContent: "center",
  },
  dateBoxToday: {
    backgroundColor: colors.primary,
  },
  dateBoxDone: {
    backgroundColor: colors.green,
  },
  dateNum: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  dateNumLight: {
    color: "#fff",
  },
  dateWd: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.subtext,
    marginTop: 1,
  },
  dateWdLight: {
    color: "rgba(255,255,255,0.85)",
  },
  middle: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  todayPill: {
    backgroundColor: colors.primary,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  todayPillText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  carriedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: colors.amberSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  carriedPillText: {
    color: colors.amber,
    fontSize: 10,
    fontWeight: "700",
  },
  sub: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 3,
  },
  right: {
    justifyContent: "center",
  },
});
