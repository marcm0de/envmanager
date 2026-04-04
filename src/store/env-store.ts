import { create } from "zustand";
import {
  EnvVariable,
  parseEnv,
  ValidationIssue,
} from "@/lib/env-parser";

type Tab = "editor" | "compare" | "validate" | "export" | "templates" | "groups";

interface EnvStore {
  // State
  variables: EnvVariable[];
  rawContent: string;
  activeTab: Tab;
  showValues: Set<string>;
  globalShowValues: boolean;
  darkMode: boolean;

  // Compare
  compareLeft: string;
  compareRight: string;

  // Actions
  setRawContent: (content: string) => void;
  setVariables: (vars: EnvVariable[]) => void;
  parseAndSet: (content: string) => void;
  updateVariable: (id: string, key: string, value: string) => void;
  removeVariable: (id: string) => void;
  addVariable: () => void;
  toggleShowValue: (id: string) => void;
  toggleGlobalShowValues: () => void;
  setActiveTab: (tab: Tab) => void;
  setDarkMode: (dark: boolean) => void;
  setCompareLeft: (content: string) => void;
  setCompareRight: (content: string) => void;
}

export const useEnvStore = create<EnvStore>((set, get) => ({
  variables: [],
  rawContent: "",
  activeTab: "editor",
  showValues: new Set(),
  globalShowValues: false,
  darkMode: true,

  compareLeft: "",
  compareRight: "",

  setRawContent: (content) => set({ rawContent: content }),
  setVariables: (vars) => set({ variables: vars }),

  parseAndSet: (content) => {
    const vars = parseEnv(content);
    set({ variables: vars, rawContent: content });
  },

  updateVariable: (id, key, value) => {
    const vars = get().variables.map((v) =>
      v.id === id ? { ...v, key, value } : v
    );
    set({ variables: vars });
  },

  removeVariable: (id) => {
    set({ variables: get().variables.filter((v) => v.id !== id) });
  },

  addVariable: () => {
    const newVar: EnvVariable = {
      id: `env_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      key: "",
      value: "",
    };
    set({ variables: [...get().variables, newVar] });
  },

  toggleShowValue: (id) => {
    const s = new Set(get().showValues);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    set({ showValues: s });
  },

  toggleGlobalShowValues: () => {
    set({ globalShowValues: !get().globalShowValues });
  },

  setActiveTab: (tab) => set({ activeTab: tab }),
  setDarkMode: (dark) => set({ darkMode: dark }),
  setCompareLeft: (content) => set({ compareLeft: content }),
  setCompareRight: (content) => set({ compareRight: content }),
}));

export type { Tab, ValidationIssue };
