"use client";

import { useEnvStore, Tab } from "@/store/env-store";
import { Moon, Sun, FileCode } from "lucide-react";
import { motion } from "framer-motion";

const tabs: { id: Tab; label: string }[] = [
  { id: "editor", label: "Editor" },
  { id: "compare", label: "Compare" },
  { id: "validate", label: "Validate" },
  { id: "export", label: "Export" },
  { id: "templates", label: "Templates" },
  { id: "groups", label: "Groups" },
];

export default function Header() {
  const { activeTab, setActiveTab, darkMode, setDarkMode } = useEnvStore();

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCode className="w-6 h-6 text-emerald-500" />
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            EnvManager
          </h1>
        </div>
        <nav className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white dark:bg-zinc-700 rounded-md shadow-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </nav>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-500" />
          ) : (
            <Moon className="w-5 h-5 text-zinc-600" />
          )}
        </button>
      </div>
    </header>
  );
}
