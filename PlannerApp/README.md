# August Planner

React Native (Expo) app for the August 2026 day-wise learning plan with checklists,
carry-forward of missed tasks, and an Android home-screen widget.

## Run the app (Expo Go)

```sh
npx expo start
```

Scan the QR code with Expo Go (Android) or Camera (iOS).

> The home-screen **widget does not work in Expo Go** — it needs the development
> build below. The app itself works fine in Expo Go either way.

## App features

- **Today tab** — only today's tasks: progress bar, carried-forward missed tasks,
  and every category (Full-Stack Development, GenAI → Python/Javascript,
  Python: Chaicode, FastAPI, DSA → Practical/Theory, Assignment) with checkboxes.
- **Plan tab** — all 24 days grouped by week with per-day progress, "+N carried"
  badges, overall stats, and reset. Tap a day for its detail screen.
- **Carry-forward** — any unchecked task automatically appears on the next day(s)
  until completed.
- Progress is stored locally in a **SQLite database** (`planner.db` via expo-sqlite) —
  durable against cache clears. First launch auto-migrates any old AsyncStorage data.
- The widget reads/writes the same SQLite db, so taps on the widget and in the app
  always stay in sync.

## Android home-screen widget

The widget (`TodayTasks`) shows all of today's tasks grouped by category and
sub-category, today's progress bar, and supports checking off tasks directly from
the home screen (taps sync back into the app).

### Build the app with the widget (development build)

**Option A — EAS Build (cloud, recommended; no local Android SDK needed):**

```sh
npm install -g eas-cli        # once
eas login                     # free Expo account
npx eas-cli build -p android --profile development
```

Download the APK on your phone when it finishes, then:

```sh
npx expo start --dev-client
```

**Option B — local build (requires Android Studio / SDK):**

```sh
npx expo run:android
```

### Add the widget to your home screen

1. Long-press the Android home screen → **Widgets**
2. Find **August Planner → Today's Tasks** and drag it out
3. It shows today's tasks instantly and refreshes automatically
   (every 30 min + on every check-off, from the app or the widget itself)

## Project structure

```
App.tsx                     # root: bottom tabs (Today / Plan) + Day stack screen
index.ts                    # entry + widget task handler registration
src/data/plan.ts            # all 24 days of the Aug 2026 plan (categories → sub-categories → tasks)
src/store/ProgressContext.tsx
src/screens/                # TodayScreen, PlanScreen, DayScreen
src/components/             # SectionCard, TaskRow, DayCard, CarriedForwardCard, ProgressBar
src/widget/                 # TodayTasksWidget (UI), widgetModel (data), widgetTaskHandler, widgetSync
```
