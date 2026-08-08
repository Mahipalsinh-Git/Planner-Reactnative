import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getDay, SECTION_META } from "../data/plan";
import { useProgress } from "../store/ProgressContext";
import { carriedForward, dayStats } from "../utils/planUtils";
import SectionCard from "../components/SectionCard";
import CarriedForwardCard from "../components/CarriedForwardCard";
import ProgressBar from "../components/ProgressBar";
import { colors } from "../theme";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Day">;

export default function DayScreen({ route }: Props) {
  const { date } = route.params;
  const day = getDay(date);
  const { completions } = useProgress();

  const carried = useMemo(
    () => (day ? carriedForward(day.date, completions) : []),
    [day, completions],
  );

  if (!day) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Day not found in plan.</Text>
      </View>
    );
  }

  const stats = dayStats(day, completions);
  const totalWithCarried = stats.total + carried.length;
  const doneWithCarried =
    stats.done + carried.filter((c) => completions[c.id]).length;
  const allClear = totalWithCarried > 0 && doneWithCarried === totalWithCarried;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      {/* Category chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {day.sections.map((s) => {
          const meta = SECTION_META[s.key];
          return (
            <View
              key={s.key}
              style={[
                styles.chip,
                { backgroundColor: meta.soft, borderColor: meta.soft },
              ]}
            >
              <Ionicons
                name={meta.icon}
                size={11}
                color={meta.color}
              />
              <Text style={[styles.chipText, { color: meta.color }]}>
                {meta.title}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Day progress */}
      <View style={styles.progressCard}>
        <View style={styles.progressRow}>
          <Text style={styles.progressTitle}>
            {allClear ? "All done for this day 🎉" : "Day progress"}
          </Text>
          <Text style={styles.progressCount}>
            {doneWithCarried}/{totalWithCarried}
          </Text>
        </View>
        <ProgressBar
          progress={totalWithCarried ? doneWithCarried / totalWithCarried : 0}
          color={allClear ? colors.green : colors.primary}
          height={8}
        />
      </View>

      {/* Carried forward */}
      <CarriedForwardCard date={day.date} />

      {/* Today's sections */}
      {day.sections.map((s) => (
        <SectionCard
          key={s.key}
          section={s}
        />
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bg,
  },
  missingText: {
    color: colors.subtext,
    fontSize: 15,
  },
  chipsRow: {
    gap: 8,
    paddingBottom: 14,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "700",
  },
  progressCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 14,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  progressCount: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.subtext,
  },
});
