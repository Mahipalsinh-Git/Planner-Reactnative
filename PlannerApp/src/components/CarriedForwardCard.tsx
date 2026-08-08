import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SECTION_META } from "../data/plan";
import { useProgress } from "../store/ProgressContext";
import { carriedForward } from "../utils/planUtils";
import TaskRow from "./TaskRow";
import { colors } from "../theme";

type Props = {
  date: string; // ISO date of the day receiving carried-forward tasks
};

export default function CarriedForwardCard({ date }: Props) {
  const { completions, toggleTask } = useProgress();
  const carried = useMemo(
    () => carriedForward(date, completions),
    [date, completions],
  );

  if (carried.length === 0) return null;

  return (
    <View style={styles.carriedCard}>
      <View style={styles.carriedHeader}>
        <View style={styles.carriedIconWrap}>
          <Ionicons
            name="return-up-back"
            size={16}
            color={colors.amber}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.carriedTitle}>Carried forward</Text>
          <Text style={styles.carriedSub}>
            {carried.length} missed task{carried.length > 1 ? "s" : ""} from
            earlier days
          </Text>
        </View>
      </View>
      <View style={styles.carriedDivider} />
      {carried.map((c) => {
        const meta = SECTION_META[c.sectionKey];
        const origin = c.groupTitle
          ? `${meta.title} · ${c.groupTitle}`
          : meta.title;
        return (
          <TaskRow
            key={c.id}
            title={c.title}
            checked={!!completions[c.id]}
            onToggle={() => toggleTask(c.id)}
            accentColor={meta.color}
            subtitle={`${origin} · from ${c.fromLabel} (${c.fromWeekday})`}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  carriedCard: {
    backgroundColor: "#FFFBEF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F5E3B8",
    marginBottom: 14,
    overflow: "hidden",
  },
  carriedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  carriedIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.amberSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  carriedTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#8A5A00",
  },
  carriedSub: {
    fontSize: 12,
    color: "#A97B14",
    marginTop: 1,
  },
  carriedDivider: {
    height: 1,
    backgroundColor: "#F5E3B8",
    marginHorizontal: 14,
  },
});
