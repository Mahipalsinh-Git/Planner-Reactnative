import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { colors } from "../theme";

type Props = {
  title: string;
  checked: boolean;
  onToggle: () => void;
  accentColor: string;
  subtitle?: string; // e.g. "from 10-Aug"
};

export default function TaskRow({
  title,
  checked,
  onToggle,
  accentColor,
  subtitle,
}: Props) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onToggle();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Ionicons
        name={checked ? "checkmark-circle" : "ellipse-outline"}
        size={26}
        color={checked ? accentColor : "#C4C9D6"}
      />
      <View style={styles.textWrap}>
        <Text
          style={[styles.title, checked && styles.titleDone]}
          numberOfLines={3}
        >
          {title}
        </Text>
        {subtitle ? (
          <View style={styles.badge}>
            <Ionicons
              name="return-up-back"
              size={11}
              color={colors.amber}
            />
            <Text style={styles.badgeText}>{subtitle}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 12,
  },
  pressed: {
    backgroundColor: "#F4F5FB",
  },
  textWrap: {
    flex: 1,
    paddingTop: 2,
  },
  title: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.text,
    fontWeight: "500",
  },
  titleDone: {
    color: colors.subtext,
    textDecorationLine: "line-through",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
    alignSelf: "flex-start",
    backgroundColor: colors.amberSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.amber,
  },
});
