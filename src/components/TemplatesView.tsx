"use client";

import { useEnvStore } from "@/store/env-store";
import { templates } from "@/lib/templates";
import { motion } from "framer-motion";
import { FileCode, ArrowRight } from "lucide-react";

export default function TemplatesView() {
  const { parseAndSet, setActiveTab } = useEnvStore();

  const handleUseTemplate = (content: string) => {
    parseAndSet(content);
    setActiveTab("editor");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Stack Templates
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Start with a pre-configured template for your stack
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((tpl) => (
          <motion.div
            key={tpl.name}
            whileHover={{ scale: 1.01 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors group"
            onClick={() => handleUseTemplate(tpl.content)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{tpl.icon}</span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {tpl.name}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {tpl.description}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 transition-colors mt-1" />
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs text-zinc-400">
              <FileCode className="w-3 h-3" />
              {tpl.content.split("\n").filter((l) => l.trim() && !l.trim().startsWith("#")).length} variables
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
