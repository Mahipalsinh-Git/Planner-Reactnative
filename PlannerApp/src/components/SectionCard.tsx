import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PlanSection, SECTION_META } from "../data/plan";
import { useProgress } from "../store/ProgressContext";
import TaskRow from "./TaskRow";
import { colors } from "../theme";

type Props = {
  section: PlanSection;
};

export default function SectionCard({ section }: Props) {
  const { completions, toggleTask, setMany } = useProgress();
  const meta = SECTION_META[section.key];

  const allTasks = section.groups.flatMap((g) => g.tasks);
  const total = allTasks.length;
  const done = allTasks.filter((t) => completions[t.id]).length;
  const allDone = done === total && total > 0;

  const toggleAll = () =>
    setMany(
      allTasks.map((t) => t.id),
      !allDone,
    );

  if (total === 0) return null;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: meta.soft }]}>
          <Ionicons
            name={meta.icon}
            size={18}
            color={meta.color}
          />
        </View>
        <Text style={styles.title}>{meta.title}</Text>
        <Text style={[styles.count, allDone && { color: colors.green }]}>
          {done}/{total}
        </Text>
        <Pressable
          onPress={toggleAll}
          hitSlop={8}
        >
          <Text style={[styles.markAll, { color: meta.color }]}>
            {allDone ? "Clear" : "Mark all"}
          </Text>
        </Pressable>
      </View>

      {section.groups.map((g, gi) => (
        <View key={g.key}>
          {g.title ? (
            <View
              style={[styles.groupHeader, gi > 0 && styles.groupHeaderSpacing]}
            >
              <View
                style={[styles.groupDot, { backgroundColor: meta.color }]}
              />
              <Text style={styles.groupTitle}>{g.title}</Text>
              <Text style={styles.groupCount}>
                {g.tasks.filter((t) => completions[t.id]).length}/
                {g.tasks.length}
              </Text>
            </View>
          ) : (
            <View style={styles.divider} />
          )}
          {g.title && <View style={styles.groupDivider} />}
          {g.tasks.map((t) => (
            <TaskRow
              key={t.id}
              title={t.title}
              checked={!!completions[t.id]}
              onToggle={() => toggleTask(t.id)}
              accentColor={meta.color}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  count: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.subtext,
  },
  markAll: {
    fontSize: 13,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: 14,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
  },
  groupHeaderSpacing: {
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  groupDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  groupTitle: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: "800",
    letterSpacing: 0.6,
    textTransform: "uppercase",
    color: colors.subtext,
  },
  groupCount: {
    fontSize: 11.5,
    fontWeight: "600",
    color: colors.subtext,
  },
  groupDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: 14,
  },
});
