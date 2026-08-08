import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AppState } from "react-native";
import { CompletionMap } from "../types";
import {
  clearCompletions,
  getCompletions,
  setTaskDone,
  setTasksDone,
} from "./progressStorage";
import { refreshTodayWidget } from "../widget/widgetSync";

type ProgressContextValue = {
  completions: CompletionMap;
  loaded: boolean;
  isDone: (id: string) => boolean;
  toggleTask: (id: string) => void;
  setMany: (ids: string[], value: boolean) => void;
  resetAll: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completions, setCompletions] = useState<CompletionMap>({});
  const [loaded, setLoaded] = useState(false);
  const completionsRef = useRef<CompletionMap>({});
  completionsRef.current = completions;

  // Initial load from SQLite
  useEffect(() => {
    (async () => {
      try {
        setCompletions(await getCompletions());
      } catch {
        // ignore read errors
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // Keep the Android home-screen widget in sync with in-app changes
  useEffect(() => {
    if (!loaded) return;
    refreshTodayWidget();
  }, [completions, loaded]);

  // Pick up toggles made from the home-screen widget while the app was away
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;
      getCompletions()
        .then(setCompletions)
        .catch(() => {});
    });
    return () => sub.remove();
  }, []);

  const toggleTask = useCallback((id: string) => {
    const done = !completionsRef.current[id];
    setCompletions((prev) => {
      const next = { ...prev };
      if (done) next[id] = true;
      else delete next[id];
      return next;
    });
    setTaskDone(id, done).catch(() => {});
  }, []);

  const setMany = useCallback((ids: string[], value: boolean) => {
    setCompletions((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        if (value) next[id] = true;
        else delete next[id];
      }
      return next;
    });
    setTasksDone(ids, value).catch(() => {});
  }, []);

  const resetAll = useCallback(() => {
    setCompletions({});
    clearCompletions().catch(() => {});
  }, []);

  const isDone = useCallback((id: string) => !!completions[id], [completions]);

  const value = useMemo(
    () => ({ completions, loaded, isDone, toggleTask, setMany, resetAll }),
    [completions, loaded, isDone, toggleTask, setMany, resetAll],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
