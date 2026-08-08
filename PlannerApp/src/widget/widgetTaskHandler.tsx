import React from "react";
import type { WidgetTaskHandlerProps } from "react-native-android-widget";
import { TodayTasksWidget } from "./TodayTasksWidget";
import { buildWidgetModel, toggleTaskInStorage } from "./widgetModel";

async function renderTodayWidget(
  renderWidget: WidgetTaskHandlerProps["renderWidget"],
) {
  const model = await buildWidgetModel();
  renderWidget(<TodayTasksWidget {...model} />);
}

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  switch (props.widgetAction) {
    case "WIDGET_ADDED":
    case "WIDGET_UPDATE":
    case "WIDGET_RESIZED":
      await renderTodayWidget(props.renderWidget);
      break;

    case "WIDGET_CLICK":
      if (props.clickAction === "TOGGLE_TASK" && props.clickActionData?.id) {
        await toggleTaskInStorage(String(props.clickActionData.id));
      }
      await renderTodayWidget(props.renderWidget);
      break;

    default:
      break;
  }
}
