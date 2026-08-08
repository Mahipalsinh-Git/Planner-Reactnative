import { registerRootComponent } from "expo";
import { Platform } from "react-native";

import App from "./App";

// Register the Android home-screen widget handler.
// Guarded so the app still runs in Expo Go (no native widget module there).
if (Platform.OS === "android") {
  try {
    const {
      registerWidgetTaskHandler,
    } = require("react-native-android-widget");
    const { widgetTaskHandler } = require("./src/widget/widgetTaskHandler");
    registerWidgetTaskHandler(widgetTaskHandler);
  } catch {
    // Native widget module unavailable — ignore.
  }
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
