import { Ionicons } from "@expo/vector-icons";

export type SectionKey =
  | "fullstack"
  | "genai"
  | "python"
  | "fastapi"
  | "dsa"
  | "assignment";

export type TaskItem = {
  id: string;
  title: string;
};

export type TaskGroup = {
  key: string; // unique within a section: "main" | "python" | "javascript" | "practical" | "theory"
  title?: string; // sub-category label (undefined for flat sections)
  tasks: TaskItem[];
};

export type PlanSection = {
  key: SectionKey;
  groups: TaskGroup[];
};

export type DayPlan = {
  date: string; // ISO: 2026-08-08
  dayLabel: string; // 08-Aug
  weekday: string; // Sat
  week: number; // 1..4
  sections: PlanSection[];
};

export const SECTION_META: Record<
  SectionKey,
  {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    soft: string;
  }
> = {
  fullstack: {
    title: "Full-Stack Development",
    icon: "code-slash",
    color: "#6366F1",
    soft: "#EEF0FE",
  },
  genai: {
    title: "GenAI",
    icon: "sparkles",
    color: "#EC4899",
    soft: "#FDEEF6",
  },
  python: {
    title: "Python: Chaicode",
    icon: "logo-python",
    color: "#0EA5E9",
    soft: "#E8F6FE",
  },
  fastapi: {
    title: "FastAPI",
    icon: "flash",
    color: "#14B8A6",
    soft: "#E5F8F5",
  },
  dsa: { title: "DSA", icon: "git-network", color: "#F59E0B", soft: "#FEF6E7" },
  assignment: {
    title: "Assignment",
    icon: "clipboard",
    color: "#10B981",
    soft: "#E7F8F2",
  },
};

// ---------- builders ----------

function makeTasks(
  date: string,
  sk: SectionKey,
  gk: string,
  titles: string[],
): TaskItem[] {
  return titles.map((title, i) => ({ id: `${date}:${sk}:${gk}:${i}`, title }));
}

function group(
  sk: SectionKey,
  gk: string,
  title: string | undefined,
  date: string,
  titles: string[],
): TaskGroup {
  return { key: gk, title, tasks: makeTasks(date, sk, gk, titles) };
}

function flat(date: string, key: SectionKey, titles: string[]): PlanSection {
  return { key, groups: [group(key, "main", undefined, date, titles)] };
}

type DayInput = {
  fullstack?: string[];
  genaiPython?: string[];
  genaiJavascript?: string[];
  python?: string[];
  fastapi?: string[];
  dsaPractical?: string[];
  dsaTheory?: string[];
  assignment?: string[];
};

function buildSections(date: string, d: DayInput): PlanSection[] {
  const sections: PlanSection[] = [];

  if (d.fullstack?.length) sections.push(flat(date, "fullstack", d.fullstack));

  const genaiGroups = [
    group("genai", "python", "Python", date, d.genaiPython ?? []),
    group("genai", "javascript", "Javascript", date, d.genaiJavascript ?? []),
  ].filter((g) => g.tasks.length > 0);
  if (genaiGroups.length) sections.push({ key: "genai", groups: genaiGroups });

  if (d.python?.length) sections.push(flat(date, "python", d.python));
  if (d.fastapi?.length) sections.push(flat(date, "fastapi", d.fastapi));

  const dsaGroups = [
    group("dsa", "practical", "Practical", date, d.dsaPractical ?? []),
    group("dsa", "theory", "Theory", date, d.dsaTheory ?? []),
  ].filter((g) => g.tasks.length > 0);
  if (dsaGroups.length) sections.push({ key: "dsa", groups: dsaGroups });

  if (d.assignment?.length)
    sections.push(flat(date, "assignment", d.assignment));

  return sections;
}

// ---------- plan data (Aug 2026) ----------

export const PLAN: DayPlan[] = [
  // ---------------- WEEK 1 ----------------
  {
    date: "2026-08-08",
    dayLabel: "08-Aug",
    weekday: "Sat",
    week: 1,
    sections: buildSections("2026-08-08", {
      fullstack: ["Object Oriented JS"],
      genaiPython: ["Intro to GenAI"],
      genaiJavascript: ["Intro to GenAI"],
      python: ["What is best way to install python", "Python inner working"],
      fastapi: ["Intro and setup"],
      dsaPractical: [
        "Two sum",
        "Contains Duplicate",
        "Valid Anagram",
        "Group anagrams",
      ],
      dsaTheory: ["01. Introduction to DSA and Time Complexity"],
    }),
  },
  {
    date: "2026-08-09",
    dayLabel: "09-Aug",
    weekday: "Sun",
    week: 1,
    sections: buildSections("2026-08-09", {
      fullstack: ["04 : Object Oriented Programming", "05 : Async JS"],
      genaiPython: ["02: Hello world + Prompt engineering"],
      genaiJavascript: ["Prompt Engineering"],
      python: ["Python in shell", "Immutable and mutable in python"],
      fastapi: ["Advanced python & Concepts"],
      dsaPractical: [
        "Product of Array Except Self",
        "Top K Frequent Elements",
        "Longest Consecutive Sequence",
        "Valid Palindrome",
      ],
      dsaTheory: ["02. Array in python | Chai aur DSA"],
      assignment: ["0_js-conditionals-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-10",
    dayLabel: "10-Aug",
    weekday: "Mon",
    week: 1,
    sections: buildSections("2026-08-10", {
      fullstack: ["Modern Async Patterns", "T4 - JS in Action"],
      genaiPython: ["03: Agentic AI - Building your own cursor"],
      genaiJavascript: ["Building AI Agents"],
      python: ["Python Data Types - Big Picture | #chaiaurpython"],
      fastapi: ["App 1: Car information viewer Part 1"],
      dsaPractical: [
        "Two Sum II",
        "3Sum",
        "Container With Most Water",
        "Move Zeroes",
      ],
      dsaTheory: ["03. Singly Linked List in Python | Chai aur DSA"],
      assignment: ["0_js-conditionals-Mahipalsinh-Git (5 - 8)"],
    }),
  },

  // ---------------- WEEK 2 ----------------
  {
    date: "2026-08-11",
    dayLabel: "11-Aug",
    weekday: "Tue",
    week: 2,
    sections: buildSections("2026-08-11", {
      fullstack: [
        "T5 - You don't know JS Part 1 + Part 2",
        "01 : Backend with typescript",
      ],
      genaiPython: ["04: Introduction to RAGs"],
      genaiJavascript: ["Introduction to RAG"],
      python: ["Internal working of python | Copy, reference counts, slice"],
      fastapi: ["App 1: Car information viewer Part 2"],
      dsaPractical: [
        "Sort Colors",
        "Valid Triangle Number",
        "Trapping Rain Water",
        "Encode and Decode Strings",
      ],
      dsaTheory: [
        "04. Doubly Linked List and Circular Linked List | Chai aur DSA",
      ],
      assignment: ["0_js-conditionals-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-12",
    dayLabel: "12-Aug",
    weekday: "Wed",
    week: 2,
    sections: buildSections("2026-08-12", {
      fullstack: [
        "02 : NodeJS internals and architecture",
        "03 : Chai aur Express",
      ],
      genaiPython: ["05: Advanced RAG With async distributed queue"],
      genaiJavascript: ["Streaming ChatGPT Clone Part 1"],
      python: ["Numbers in depth in python"],
      fastapi: ["App 2: Social media feed Part 1"],
      dsaPractical: [
        "Valid Parentheses",
        "Min Stack",
        "Evaluate Reverse Polish Notation",
        "Daily Temperatures",
      ],
      dsaTheory: ["05. Stack in Python"],
      assignment: ["1_js-datatypes-foundation-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-13",
    dayLabel: "13-Aug",
    weekday: "Thu",
    week: 2,
    sections: buildSections("2026-08-13", {
      fullstack: [
        "04 : Building RESTFul api Part 1",
        "05 : Building RESTFul api Part 2",
      ],
      genaiPython: ["06: Introduction to Langgraph"],
      genaiJavascript: ["Streaming ChatGPT Clone Part 2"],
      python: ["Strings in python"],
      fastapi: ["App 2: Social media feed Part 2"],
      dsaPractical: [
        "Decode String",
        "Largest Rectangle in Histogram",
        "Longest Valid Parentheses",
        "Reverse Linked List",
      ],
      dsaTheory: ["06. Queue and Deque in Python | Chai aur DSA"],
      assignment: ["1_js-datatypes-foundation-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-14",
    dayLabel: "14-Aug",
    weekday: "Fri",
    week: 2,
    sections: buildSections("2026-08-14", {
      fullstack: [
        "07 : Authentication and Authorization",
        "08 : Auth. with Typescript, Drizzle & Postgres",
      ],
      genaiPython: ["07: Langgraph part 2"],
      genaiJavascript: ["Advanced RAG Patterns"],
      python: ["List in python", "Dictionary in python"],
      fastapi: ["App 3 Todo list Part 1"],
      dsaPractical: [
        "Merge Two Sorted Lists",
        "Linked List Cycle",
        "Reorder List",
        "Remove Nth Node From End",
      ],
      dsaTheory: ["07. Circular Queue in Python"],
      assignment: ["1_js-datatypes-foundation-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-15",
    dayLabel: "15-Aug",
    weekday: "Sat",
    week: 2,
    sections: buildSections("2026-08-15", {
      fullstack: [
        "06 : T9 - Object oriented JS",
        "09 : T-10 Total Typescript + playlist",
      ],
      genaiPython: ["08: Human in the loop"],
      genaiJavascript: ["Vectorless RAG"],
      python: ["Tuples in python"],
      fastapi: ["App 3 Todo list Part 2", "Goodbye"],
      dsaPractical: [
        "Add Two Numbers",
        "Swap Nodes in Pairs",
        "Palindrome Linked List",
        "LRU Cache",
      ],
      dsaTheory: ["08. Recursion in python | Chai aur DSA"],
      assignment: ["2_js-datatypes-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-16",
    dayLabel: "16-Aug",
    weekday: "Sun",
    week: 2,
    sections: buildSections("2026-08-16", {
      fullstack: ["10 : Chai aur SQL Part 1", "11 : Chai aur SQL Part 2"],
      genaiPython: ["09: Introduction to memory"],
      genaiJavascript: ["Memory in AI Agents"],
      python: ["Solve 10 conditional problems in python"],
      fastapi: ["Backend with FastAPI - Part 1"],
      dsaPractical: [
        "Max Sum Subarray of Size K",
        "Longest Substring Without Repeats",
        "Permutation in String",
        "Longest Repeating Character Replacement",
      ],
      dsaTheory: [
        "09. Introduction to Tree & Types of tree & Its Representation",
      ],
      assignment: ["2_js-datatypes-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-17",
    dayLabel: "17-Aug",
    weekday: "Mon",
    week: 2,
    sections: buildSections("2026-08-17", {
      fullstack: [
        "12 : Reading and writing files",
        "13 : RESTful api building",
      ],
      genaiPython: ["10: Langfuse self deployment"],
      genaiJavascript: ["Introduction to Agent SDK"],
      python: ["Solve 10 loop problems in python"],
      fastapi: ["Backend with FastAPI - Part 2"],
      dsaPractical: [
        "Binary Search",
        "Search a 2D Matrix",
        "Find Minimum in Rotated Sorted Array",
        "Search in Rotated Sorted Array",
      ],
      dsaTheory: ["10. Tree Traversal | Chai aur DSA"],
      assignment: ["2_js-datatypes-Mahipalsinh-Git (9 - 12)"],
    }),
  },

  // ---------------- WEEK 3 ----------------
  {
    date: "2026-08-18",
    dayLabel: "18-Aug",
    weekday: "Tue",
    week: 3,
    sections: buildSections("2026-08-18", {
      fullstack: [
        "14 : JWT keys & OpenID Connect",
        "15 : OpenID Connect & Intro to websockets",
      ],
      genaiPython: ["11: Advanced RAG patterns"],
      genaiJavascript: ["Building notebookLLM Clone Part 1"],
      python: ["Behind the scene of loops in python"],
      fastapi: ["Building project chai menu"],
      dsaPractical: [
        "Apple Harvest (Koko Eating Bananas)",
        "Minimum Shipping Capacity",
        "Kth Smallest in a Sorted Matrix",
        "Split Array Largest Sum",
      ],
      dsaTheory: ["11. What is BST, Insertion and Searching in BST"],
      assignment: ["3_js-loops-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-19",
    dayLabel: "19-Aug",
    weekday: "Wed",
    week: 3,
    sections: buildSections("2026-08-19", {
      fullstack: [
        "16 : Sockets, Redis, Rate limiting: 1 million checkbox",
        "17 : High throughput systems: Kafka",
      ],
      genaiPython: ["12: Building voice agents"],
      genaiJavascript: ["Building notebookLLM Clone Part 2"],
      python: ["Solve 10 problems on functions in python"],
      fastapi: ["Project pincode lookup"],
      dsaPractical: [
        "Maximum Depth of Binary Tree",
        "Invert Binary Tree",
        "Diameter of a Binary Tree",
        "Same Tree",
      ],
      dsaTheory: ["12. Deletion in BST"],
      assignment: ["3_js-loops-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-20",
    dayLabel: "20-Aug",
    weekday: "Thu",
    week: 3,
    sections: buildSections("2026-08-20", {
      fullstack: ["18 : Chai aur React Part 1", "19 : Chai aur React Part 2"],
      genaiPython: ["13: Introduction to MCP"],
      genaiJavascript: ["10th Aug class"],
      python: ["Scopes and closure in python"],
      fastapi: ["Building another project - Rangmanch"],
      dsaPractical: [
        "Path Sum",
        "Path Sum II",
        "Lowest Common Ancestor of a Binary Tree",
        "Validate Binary Search Tree",
      ],
      dsaTheory: ["13. Graph and Its Matrix Representation in Python"],
      assignment: ["3_js-loops-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-21",
    dayLabel: "21-Aug",
    weekday: "Fri",
    week: 3,
    sections: buildSections("2026-08-21", {
      fullstack: ["20 : Chai aur React Part 3", "21 : Chai aur React Part 4"],
      genaiPython: ["14: Guardrails and AWS Deployments"],
      genaiJavascript: ["12th Aug class"],
      python: ["Object Oriented Programming in python"],
      fastapi: ["AI way of writing code"],
      dsaPractical: [
        "Binary Tree Tilt",
        "Longest Univalue Path",
        "Serialize and Deserialize Binary Tree",
        "Binary Tree Maximum Path Sum",
      ],
      dsaTheory: ["14. Graph Adjacency List Representation"],
      assignment: ["4_js-functions-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-22",
    dayLabel: "22-Aug",
    weekday: "Sat",
    week: 3,
    sections: buildSections("2026-08-22", {
      fullstack: [
        "22 : T14 - React masterclass",
        "23 : Form builder SaaS with Turborepo, trpc & Type safety",
      ],
      genaiPython: ["15: Agents & fine tuning"],
      genaiJavascript: ["17th Aug class"],
      python: ["What are decorators in python", "Farewell to python series"],
      fastapi: ["Project Dabbawala with fastapi"],
      dsaPractical: [
        "Number of Islands",
        "Pacific Atlantic Water Flow",
        "Surrounded Regions",
        "Copy Graph",
      ],
      dsaTheory: ["15. Graph Traversal DFS"],
      assignment: ["4_js-functions-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-23",
    dayLabel: "23-Aug",
    weekday: "Sun",
    week: 3,
    sections: buildSections("2026-08-23", {
      fullstack: [
        "24 : Scaling modern form SaaS with monorepos, trpc & Type safety",
        "25 : Building a full-stack monorepo with turborepo & trpc - verify",
      ],
      genaiPython: ["16: Fine tuning and discussion"],
      genaiJavascript: ["19th Aug class"],
      python: ["Python Project - Youtube manager app"],
      fastapi: ["Project - Header based Auth system"],
      dsaPractical: [
        "Graph Valid Tree",
        "Shortest dist from 2",
        "Cheapest Flights Within K Stops",
        "Path With Minimum Effort",
      ],
      dsaTheory: ["16. BFS Graph Traversal"],
      assignment: ["4_js-functions-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-24",
    dayLabel: "24-Aug",
    weekday: "Mon",
    week: 3,
    sections: buildSections("2026-08-24", {
      fullstack: [
        "26 : Understanding fullstack frameworks",
        "27 : Chai aur Next.js",
      ],
      genaiJavascript: ["Continue as per Class"],
      python: ["Python project Youtube manager with sqlite3"],
      fastapi: ["Learn RAG in AI development"],
      dsaPractical: [
        "parent[]",
        "in-degree (prereqs left)",
        "in-degree (prereqs left)",
        "Word Ladder",
      ],
      dsaTheory: ["17. Bubble Sort | Chai aur DSA"],
      assignment: ["5_js-async-oops-Mahipalsinh-Git (1 - 4)"],
    }),
  },

  // ---------------- WEEK 4 ----------------
  {
    date: "2026-08-25",
    dayLabel: "25-Aug",
    weekday: "Tue",
    week: 4,
    sections: buildSections("2026-08-25", {
      fullstack: ["28 : Building ChaiForms SaaS", "29 : Introduction to GenAI"],
      python: ["Handling API in python"],
      fastapi: ["Building vakil vision AI app with FastAPI"],
      dsaPractical: [
        "Kth Largest Element in an Array",
        "K Closest Points to Origin",
        "Find K Closest Elements",
        "Task Scheduler",
      ],
      dsaTheory: ["18. Selection Sort"],
      assignment: ["5_js-async-oops-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-26",
    dayLabel: "26-Aug",
    weekday: "Wed",
    week: 4,
    sections: buildSections("2026-08-26", {
      fullstack: [
        "30 : Workflows and Agents in Actions",
        "31 : Production deployment masterclass",
      ],
      python: ["Python Project Youtube manager with mongoDB"],
      fastapi: ["Build Yatra agent with FastAPI"],
      dsaPractical: [
        "Merge K Sorted Lists",
        "Median from Data Stream",
        "Subsets",
        "Combination Sum",
      ],
      dsaTheory: ["19. Insertion Sort"],
      assignment: ["5_js-async-oops-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-27",
    dayLabel: "27-Aug",
    weekday: "Thu",
    week: 4,
    sections: buildSections("2026-08-27", {
      fullstack: ["36 : Advanced authorization systems", "37 : AWS DevOps"],
      python: [
        "Python Virtual environment guide",
        "Explore Open source code of python",
      ],
      fastapi: ["Build netra vision app"],
      dsaPractical: [
        "Generate Parentheses",
        "Letter Combinations of a Phone Number",
        "Palindrome Partitioning",
        "N-Queens",
      ],
      dsaTheory: ["20. Merge Sort | Chai aur DSA"],
      assignment: ["6_js-dom-Mahipalsinh-Git (1 - 4)"],
    }),
  },
  {
    date: "2026-08-28",
    dayLabel: "28-Aug",
    weekday: "Fri",
    week: 4,
    sections: buildSections("2026-08-28", {
      fullstack: [
        "32 : Corsair Hackathon",
        "33 : AI Powered code review Part 1",
      ],
      python: [
        "(Optional) Conda and jupyter notebook in python",
        "Python for javascript developers",
      ],
      dsaPractical: [
        "Climbing Stairs",
        "House Robber",
        "Coin Change",
        "Word Break",
      ],
      dsaTheory: ["21. QuickSort in Python"],
      assignment: ["6_js-dom-Mahipalsinh-Git (5 - 8)"],
    }),
  },
  {
    date: "2026-08-29",
    dayLabel: "29-Aug",
    weekday: "Sat",
    week: 4,
    sections: buildSections("2026-08-29", {
      fullstack: [
        "34 : AI Powered code review Part 2",
        "35 : AI Powered code review Part 3",
      ],
      dsaPractical: [
        "Longest Increasing Subsequence",
        "Longest Common Subsequence",
        "Unique Paths",
        "Decode Ways",
      ],
      dsaTheory: ["22. Divide and Conquer"],
      assignment: ["6_js-dom-Mahipalsinh-Git (9 - 12)"],
    }),
  },
  {
    date: "2026-08-30",
    dayLabel: "30-Aug",
    weekday: "Sun",
    week: 4,
    sections: buildSections("2026-08-30", {
      fullstack: [
        "38 : Building your own V0 Part 1",
        "39 : Building your own V0 Part 2",
      ],
      dsaPractical: ["Maximum Subarray", "Maximal Square", "Edit Distance"],
      dsaTheory: ["23. Greedy Algorithm"],
      assignment: ["7_auth-api-Mahipalsinh-Git"],
    }),
  },
  {
    date: "2026-08-31",
    dayLabel: "31-Aug",
    weekday: "Mon",
    week: 4,
    sections: buildSections("2026-08-31", {
      dsaPractical: [
        "Best Time to Buy and Sell Stock",
        "Jump Game",
        "Jump Game II",
        "Gas Station",
        "Partition Labels",
        "Merge Intervals",
        "Insert Interval",
        "Meeting Rooms II",
      ],
      dsaTheory: [
        "24. Fractional Knapsack, Greedy Algorithm Part 2",
        "25. Dynamic Programming 01 Knapsack Problem",
      ],
      assignment: [
        "8_first-crud-app-Mahipalsinh-Git",
        "9_image-upload-api-Mahipalsinh-Git",
      ],
    }),
  },
];

export const getDay = (date: string): DayPlan | undefined =>
  PLAN.find((d) => d.date === date);
