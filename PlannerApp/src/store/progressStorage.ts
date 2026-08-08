import * as SQLite from "expo-sqlite";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CompletionMap } from "../types";

/**
 * Durable task-progress store backed by SQLite (planner.db).
 * Survives cache clears; rows are written per-task so state is never lost mid-write.
 * Includes a one-time migration from the legacy AsyncStorage format.
 */

const LEGACY_ASYNC_KEY = "@planner/completions/v1";

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync("planner.db");
      await db.execAsync(
        `CREATE TABLE IF NOT EXISTS completions (
           task_id TEXT PRIMARY KEY NOT NULL,
           done_at TEXT NOT NULL DEFAULT ''
         );`,
      );
      await migrateLegacyAsyncStorage(db);
      return db;
    })();
  }
  return dbPromise;
}

async function migrateLegacyAsyncStorage(
  db: SQLite.SQLiteDatabase,
): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(LEGACY_ASYNC_KEY);
    if (!raw) return;
    const map = JSON.parse(raw) as CompletionMap;
    const ids = Object.keys(map).filter((k) => map[k]);
    const now = new Date().toISOString();
    await db.withTransactionAsync(async () => {
      for (const id of ids) {
        await db.runAsync(
          "INSERT OR IGNORE INTO completions (task_id, done_at) VALUES (?, ?)",
          [id, now],
        );
      }
    });
    await AsyncStorage.removeItem(LEGACY_ASYNC_KEY);
  } catch {
    // migration is best-effort; never block app start
  }
}

export async function getCompletions(): Promise<CompletionMap> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ task_id: string }>(
    "SELECT task_id FROM completions",
  );
  const map: CompletionMap = {};
  for (const row of rows) map[row.task_id] = true;
  return map;
}

export async function setTaskDone(id: string, done: boolean): Promise<void> {
  const db = await getDb();
  if (done) {
    await db.runAsync(
      "INSERT OR REPLACE INTO completions (task_id, done_at) VALUES (?, ?)",
      [id, new Date().toISOString()],
    );
  } else {
    await db.runAsync("DELETE FROM completions WHERE task_id = ?", [id]);
  }
}

export async function setTasksDone(
  ids: string[],
  done: boolean,
): Promise<void> {
  if (ids.length === 0) return;
  const db = await getDb();
  const now = new Date().toISOString();
  await db.withTransactionAsync(async () => {
    for (const id of ids) {
      if (done) {
        await db.runAsync(
          "INSERT OR REPLACE INTO completions (task_id, done_at) VALUES (?, ?)",
          [id, now],
        );
      } else {
        await db.runAsync("DELETE FROM completions WHERE task_id = ?", [id]);
      }
    }
  });
}

export async function clearCompletions(): Promise<void> {
  const db = await getDb();
  await db.runAsync("DELETE FROM completions");
}
