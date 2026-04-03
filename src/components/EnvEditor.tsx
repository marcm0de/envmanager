"use client";

import { useState } from "react";
import { useEnvStore } from "@/store/env-store";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  EyeOff,
  Trash2,
  Plus,
  Upload,
  Copy,
  EyeIcon,
  EyeOffIcon,
} from "lucide-react";
import { serializeEnv } from "@/lib/env-parser";

export default function EnvEditor() {
  const {
    variables,
    parseAndSet,
    updateVariable,
    removeVariable,
    addVariable,
    showValues,
    toggleShowValue,
    globalShowValues,
    toggleGlobalShowValues,
  } = useEnvStore();
  const [pasteMode, setPasteMode] = useState(variables.length === 0);
  const [pasteContent, setPasteContent] = useState("");

  const handleParse = () => {
    if (pasteContent.trim()) {
      parseAndSet(pasteContent);
      setPasteMode(false);
    }
  };

  const handleCopy = () => {
    const content = serializeEnv(variables);
    navigator.clipboard.writeText(content);
  };

  if (pasteMode) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Paste your .env content
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Paste your environment variables below to parse them into an editable table
              </p>
            </div>
            {variables.length > 0 && (
              <button
                onClick={() => setPasteMode(false)}
                className="text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
              >
                Back to editor
              </button>
            )}
          </div>
          <textarea
            value={pasteContent}
            onChange={(e) => setPasteContent(e.target.value)}
            placeholder={`DATABASE_URL=postgresql://localhost:5432/mydb\nAPI_KEY=sk-1234567890\nDEBUG=true`}
            className="w-full h-64 p-4 font-mono text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
          <button
            onClick={handleParse}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
          >
            <Upload className="w-4 h-4" />
            Parse Variables
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
        {/* Toolbar */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {variables.filter((v) => !v.isComment).length} variables
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleGlobalShowValues}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-400"
            >
              {globalShowValues ? (
                <EyeOffIcon className="w-4 h-4" />
              ) : (
                <EyeIcon className="w-4 h-4" />
              )}
              {globalShowValues ? "Hide All" : "Show All"}
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-400"
            >
              <Copy className="w-4 h-4" />
              Copy
            </button>
            <button
              onClick={() => setPasteMode(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-400"
            >
              <Upload className="w-4 h-4" />
              Paste New
            </button>
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2 px-4 py-2 border-b border-zinc-100 dark:border-zinc-800 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
          <span>Key</span>
          <span>Value</span>
          <span className="w-20 text-center">Actions</span>
        </div>

        {/* Variables */}
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          <AnimatePresence>
            {variables.map((v) => {
              if (v.isComment) {
                return (
                  <motion.div
                    key={v.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-4 py-2 flex items-center gap-2"
                  >
                    <span className="text-sm text-zinc-400 dark:text-zinc-500 italic font-mono">
                      # {v.comment}
                    </span>
                    <button
                      onClick={() => removeVariable(v.id)}
                      className="ml-auto p-1 text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                );
              }

              const isVisible = globalShowValues || showValues.has(v.id);

              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-[1fr_1fr_auto] gap-2 px-4 py-2 items-center hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <input
                    value={v.key}
                    onChange={(e) => updateVariable(v.id, e.target.value, v.value)}
                    className="font-mono text-sm px-2 py-1.5 bg-transparent border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 focus:border-emerald-500 dark:focus:border-emerald-500 rounded text-zinc-900 dark:text-zinc-100 focus:outline-none transition-colors"
                    placeholder="KEY"
                  />
                  <div className="relative">
                    <input
                      type={isVisible ? "text" : "password"}
                      value={v.value}
                      onChange={(e) =>
                        updateVariable(v.id, v.key, e.target.value)
                      }
                      className="w-full font-mono text-sm px-2 py-1.5 pr-8 bg-transparent border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 focus:border-emerald-500 dark:focus:border-emerald-500 rounded text-zinc-900 dark:text-zinc-100 focus:outline-none transition-colors"
                      placeholder="value"
                    />
                    <button
                      onClick={() => toggleShowValue(v.id)}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                    >
                      {isVisible ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="w-20 flex justify-center">
                    <button
                      onClick={() => removeVariable(v.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors rounded hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Add Variable */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <button
            onClick={addVariable}
            className="flex items-center gap-2 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Variable
          </button>
        </div>
      </div>
    </motion.div>
  );
}
