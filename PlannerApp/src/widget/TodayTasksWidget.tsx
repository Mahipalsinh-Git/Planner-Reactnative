import React from "react";
import {
  FlexWidget,
  ListWidget,
  TextWidget,
} from "react-native-android-widget";
import { WIDGET_COLORS, WidgetModel, WidgetRow } from "./widgetModel";

function CategoryRow({ row }: { row: WidgetRow }) {
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        width: "match_parent",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: row.soft,
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 6,
        marginTop: 8,
        marginBottom: 2,
      }}
    >
      <TextWidget
        text={row.text}
        style={{
          color: row.color,
          fontSize: 12,
          fontWeight: "bold",
          letterSpacing: 0.5,
        }}
      />
      <FlexWidget style={{ flex: 1 }} />
      {row.countText ? (
        <TextWidget
          text={row.countText}
          style={{ color: row.color, fontSize: 11, fontWeight: "bold" }}
        />
      ) : null}
    </FlexWidget>
  );
}

function SubRow({ row }: { row: WidgetRow }) {
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        width: "match_parent",
        paddingLeft: 10,
        paddingTop: 5,
        paddingBottom: 1,
      }}
    >
      <TextWidget
        text={row.text.toUpperCase()}
        style={{
          color: row.color,
          fontSize: 10,
          fontWeight: "bold",
          letterSpacing: 0.8,
        }}
      />
    </FlexWidget>
  );
}

function TaskRowWidget({ row }: { row: WidgetRow }) {
  return (
    <FlexWidget
      clickAction="TOGGLE_TASK"
      clickActionData={{ id: row.taskId ?? "" }}
      accessibilityLabel={row.text}
      style={{
        width: "match_parent",
        paddingHorizontal: 4,
        paddingVertical: 5,
      }}
    >
      <TextWidget
        text={`${row.done ? "✓" : "○"}  ${row.text}`}
        maxLines={2}
        truncate="END"
        style={{
          width: "match_parent",
          fontSize: 13,
          color: row.done ? WIDGET_COLORS.muted : WIDGET_COLORS.ink,
          fontWeight: row.done ? "normal" : "500",
        }}
      />
    </FlexWidget>
  );
}

export function TodayTasksWidget(model: WidgetModel) {
  const allDone = model.total > 0 && model.done === model.total;
  const barColor = allDone ? WIDGET_COLORS.green : WIDGET_COLORS.primary;

  return (
    <FlexWidget
      style={{
        width: "match_parent",
        height: "match_parent",
        flexDirection: "column",
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 14,
      }}
    >
      {/* Header */}
      <FlexWidget
        style={{
          width: "match_parent",
          flexDirection: "row",
          alignItems: "center",
        }}
        clickAction="OPEN_APP"
      >
        <TextWidget
          text={
            model.emptyMessage
              ? "AUGUST 2026"
              : `TODAY · ${model.weekday.toUpperCase()}`
          }
          style={{
            fontSize: 11,
            fontWeight: "bold",
            color: WIDGET_COLORS.primary,
            letterSpacing: 1,
          }}
        />
        <FlexWidget style={{ flex: 1 }} />
        <TextWidget
          text={model.dayLabel}
          style={{
            fontSize: 11,
            fontWeight: "bold",
            color: WIDGET_COLORS.muted,
          }}
        />
      </FlexWidget>

      {model.emptyMessage ? (
        <FlexWidget
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
          clickAction="OPEN_APP"
        >
          <TextWidget
            text={model.emptyMessage}
            style={{
              fontSize: 14,
              fontWeight: "bold",
              color: WIDGET_COLORS.ink,
              textAlign: "center",
            }}
          />
        </FlexWidget>
      ) : (
        <>
          {/* Progress bar + count */}
          <FlexWidget
            style={{
              width: "match_parent",
              flexDirection: "row",
              alignItems: "center",
              flexGap: 8,
              marginTop: 8,
            }}
            clickAction="OPEN_APP"
          >
            <FlexWidget
              style={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                backgroundColor: WIDGET_COLORS.border,
                flexDirection: "row",
                overflow: "hidden",
              }}
            >
              {model.done > 0 ? (
                <FlexWidget
                  style={{
                    flex: model.done,
                    height: 6,
                    backgroundColor: barColor,
                  }}
                />
              ) : null}
              {model.total - model.done > 0 ? (
                <FlexWidget
                  style={{ flex: model.total - model.done, height: 6 }}
                />
              ) : null}
            </FlexWidget>
            <TextWidget
              text={`${model.done}/${model.total}`}
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: allDone ? WIDGET_COLORS.green : WIDGET_COLORS.muted,
              }}
            />
          </FlexWidget>

          {/* Task list */}
          <ListWidget
            style={{
              width: "match_parent",
              height: "match_parent",
              marginTop: 6,
            }}
          >
            {model.rows.map((row) =>
              row.kind === "category" ? (
                <CategoryRow
                  key={row.key}
                  row={row}
                />
              ) : row.kind === "sub" ? (
                <SubRow
                  key={row.key}
                  row={row}
                />
              ) : (
                <TaskRowWidget
                  key={row.key}
                  row={row}
                />
              ),
            )}
          </ListWidget>
        </>
      )}
    </FlexWidget>
  );
}
