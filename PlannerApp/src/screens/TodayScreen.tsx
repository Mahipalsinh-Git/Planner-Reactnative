import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { getDay, PLAN } from "../data/plan";
import { useProgress } from "../store/ProgressContext";
import { carriedForward, dayStats, todayStr } from "../utils/planUtils";
import SectionCard from "../components/SectionCard";
import CarriedForwardCard from "../components/CarriedForwardCard";
import ProgressBar from "../components/ProgressBar";
import { colors } from "../theme";

export default function TodayScreen() {
  const { completions } = useProgress();
  const today = todayStr();
  const day = getDay(today);

  const carried = useMemo(
    () => (day ? carriedForward(day.date, completions) : []),
    [day, completions],
  );

  if (!day) {
    const beforeStart = today < PLAN[0].date;
    return (
      <SafeAreaView
        style={styles.safe}
        edges={["top"]}
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>AUGUST 2026</Text>
          <Text style={styles.title}>Today</Text>
        </View>
        <View style={styles.emptyWrap}>
          <View style={styles.emptyIconWrap}>
            <Ionicons
              name="calendar-outline"
              size={40}
              color={colors.primary}
            />
          </View>
          <Text style={styles.emptyTitle}>
            {beforeStart ? "Plan starts 08-Aug" : "Plan complete 🎉"}
          </Text>
          <Text style={styles.emptySub}>
            {beforeStart
              ? "Your August learning plan hasn't started yet. Check the Plan tab to see what's ahead."
              : "All 24 days of the plan are over. Check the Plan tab to review your progress."}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const stats = dayStats(day, completions);
  const totalWithCarried = stats.total + carried.length;
  const doneWithCarried =
    stats.done + carried.filter((c) => completions[c.id]).length;
  const allClear = totalWithCarried > 0 && doneWithCarried === totalWithCarried;

  return (
    <SafeAreaView
      style={styles.safe}
      edges={["top"]}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.kicker}>
              TODAY · {day.weekday.toUpperCase()}
            </Text>
            <Text style={styles.title}>{day.dayLabel}</Text>
          </View>
          <View style={[styles.countPill, allClear && styles.countPillDone]}>
            <Text
              style={[
                styles.countPillText,
                allClear && styles.countPillTextDone,
              ]}
            >
              {doneWithCarried}/{totalWithCarried} done
            </Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressTitle}>
              {allClear ? "All done for today 🎉" : "Today's progress"}
            </Text>
          </View>
          <ProgressBar
            progress={totalWithCarried ? doneWithCarried / totalWithCarried : 0}
            color={allClear ? colors.green : colors.primary}
            height={8}
          />
        </View>

        <CarriedForwardCard date={day.date} />

        {day.sections.map((s) => (
          <SectionCard
            key={s.key}
            section={s}
          />
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  kicker: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: colors.primary,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
    marginTop: 2,
  },
  countPill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  countPillDone: {
    backgroundColor: colors.greenSoft,
    borderColor: colors.greenSoft,
  },
  countPillText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.text,
  },
  countPillTextDone: {
    color: colors.green,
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
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.subtext,
    textAlign: "center",
  },
});
