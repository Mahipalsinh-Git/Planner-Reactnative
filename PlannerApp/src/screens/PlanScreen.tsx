import React, { useMemo } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { PLAN, DayPlan } from "../data/plan";
import { useProgress } from "../store/ProgressContext";
import {
  carriedForward,
  dayStats,
  overallStats,
  overdueCount,
  todayStr,
} from "../utils/planUtils";
import DayCard from "../components/DayCard";
import ProgressBar from "../components/ProgressBar";
import { colors } from "../theme";
import { RootStackParamList } from "../types";

type WeekSection = { title: string; data: DayPlan[] };

export default function PlanScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { completions, loaded, resetAll } = useProgress();

  const weeks = useMemo<WeekSection[]>(() => {
    const map = new Map<number, DayPlan[]>();
    for (const day of PLAN) {
      if (!map.has(day.week)) map.set(day.week, []);
      map.get(day.week)!.push(day);
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([week, days]) => ({
        title: `WEEK ${week}  ·  ${days[0].dayLabel} – ${days[days.length - 1].dayLabel}`,
        data: days,
      }));
  }, []);

  const stats = useMemo(() => overallStats(completions), [completions]);
  const overdue = useMemo(() => overdueCount(completions), [completions]);
  const today = todayStr();
  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  const confirmReset = () => {
    Alert.alert(
      "Reset progress",
      "This will uncheck every task in the plan. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset", style: "destructive", onPress: resetAll },
      ],
    );
  };

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.safe}
      edges={["top"]}
    >
      <SectionList
        sections={weeks}
        keyExtractor={(item) => item.date}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.kicker}>LEARNING PLAN</Text>
                <Text style={styles.title}>August 2026</Text>
              </View>
              <Pressable
                onPress={confirmReset}
                hitSlop={10}
                style={styles.resetBtn}
              >
                <Ionicons
                  name="refresh"
                  size={18}
                  color={colors.subtext}
                />
              </Pressable>
            </View>

            <View style={styles.statsCard}>
              <View style={styles.statsTopRow}>
                <View>
                  <Text style={styles.pct}>{pct}%</Text>
                  <Text style={styles.pctLabel}>overall complete</Text>
                </View>
                <View style={styles.statsRight}>
                  <View style={styles.statChip}>
                    <Ionicons
                      name="checkmark-done"
                      size={13}
                      color={colors.green}
                    />
                    <Text style={styles.statChipText}>
                      {stats.done}/{stats.total} tasks
                    </Text>
                  </View>
                  <View style={styles.statChip}>
                    <Ionicons
                      name="calendar"
                      size={13}
                      color={colors.primary}
                    />
                    <Text style={styles.statChipText}>
                      {stats.daysCompleted}/24 days
                    </Text>
                  </View>
                </View>
              </View>
              <ProgressBar
                progress={stats.total ? stats.done / stats.total : 0}
                height={10}
                color={pct === 100 ? colors.green : colors.primary}
              />
              {overdue > 0 ? (
                <View style={styles.overdueRow}>
                  <Ionicons
                    name="alert-circle"
                    size={14}
                    color={colors.amber}
                  />
                  <Text style={styles.overdueText}>
                    {overdue} missed task{overdue > 1 ? "s" : ""} carried
                    forward to today
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.weekHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => {
          const s = dayStats(item, completions);
          const carried = carriedForward(item.date, completions).length;
          return (
            <DayCard
              day={item}
              done={s.done}
              total={s.total}
              carriedCount={carried}
              isToday={item.date === today}
              isPast={item.date < today}
              onPress={() => navigation.navigate("Day", { date: item.date })}
            />
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bg,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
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
  resetBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  statsCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
  },
  statsTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  pct: {
    fontSize: 34,
    fontWeight: "800",
    color: colors.text,
  },
  pctLabel: {
    fontSize: 12,
    color: colors.subtext,
    fontWeight: "600",
  },
  statsRight: {
    gap: 8,
    alignItems: "flex-end",
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#F0F1F8",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.text,
  },
  overdueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    backgroundColor: colors.amberSoft,
    padding: 10,
    borderRadius: 10,
  },
  overdueText: {
    fontSize: 12.5,
    fontWeight: "600",
    color: colors.amber,
    flex: 1,
  },
  weekHeader: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    color: colors.subtext,
    marginTop: 16,
    marginBottom: 10,
    marginLeft: 2,
  },
});
