export type RootStackParamList = {
  Tabs: undefined;
  Day: { date: string };
};

export type TabParamList = {
  Today: undefined;
  Plan: undefined;
};

export type CompletionMap = Record<string, boolean>;
