import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CompletionMap } from "../types";

const STORAGE_KEY = "@planner/completions/v1";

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

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setCompletions(JSON.parse(raw));
      } catch (e) {
        // ignore corrupted storage
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(completions)).catch(
      () => {},
    );
  }, [completions, loaded]);

  const toggleTask = useCallback((id: string) => {
    setCompletions((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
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
  }, []);

  const resetAll = useCallback(() => setCompletions({}), []);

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
