import React from "react";
import { Platform } from "react-native";
import { WIDGET_NAME } from "./widgetModel";

/**
 * Pushes the latest today-task state into the Android home-screen widget.
 * Safe to call anywhere — no-ops on non-Android platforms and inside Expo Go
 * (where the native widget module is not available).
 */
export async function refreshTodayWidget(): Promise<void> {
  if (Platform.OS !== "android") return;
  try {
    const { requestWidgetUpdate } = require("react-native-android-widget");
    const { buildWidgetModel } = require("./widgetModel");
    const { TodayTasksWidget } = require("./TodayTasksWidget");

    const model = await buildWidgetModel();
    await requestWidgetUpdate({
      widgetName: WIDGET_NAME,
      renderWidget: () => <TodayTasksWidget {...model} />,
      widgetNotFound: () => {},
    });
  } catch {
    // Native module unavailable (e.g. Expo Go) — ignore.
  }
}
