"use client";

import { useState } from "react";
import { useEnvStore } from "@/store/env-store";
import {
  serializeEnv,
  generateEnvExample,
  exportAsJson,
  exportAsYaml,
  exportAsDockerEnvFile,
} from "@/lib/env-parser";
import { motion } from "framer-motion";
import { Download, Copy, Check, FileCode } from "lucide-react";

type ExportFormat = "env" | "env-example" | "json" | "yaml" | "docker";

const formats: { id: ExportFormat; label: string; ext: string }[] = [
  { id: "env", label: ".env", ext: ".env" },
  { id: "env-example", label: ".env.example", ext: ".env.example" },
  { id: "json", label: "JSON", ext: ".json" },
  { id: "yaml", label: "YAML", ext: ".yaml" },
  { id: "docker", label: "Docker --env-file", ext: ".env" },
];

export default function ExportView() {
  const { variables } = useEnvStore();
  const [activeFormat, setActiveFormat] = useState<ExportFormat>("env");
  const [copied, setCopied] = useState(false);

  const getContent = (): string => {
    switch (activeFormat) {
      case "env": return serializeEnv(variables);
      case "env-example": return generateEnvExample(variables);
      case "json": return exportAsJson(variables);
      case "yaml": return exportAsYaml(variables);
      case "docker": return exportAsDockerEnvFile(variables);
    }
  };

  const content = getContent();

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const fmt = formats.find((f) => f.id === activeFormat)!;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fmt.ext.startsWith(".") ? fmt.ext.slice(1) : fmt.ext;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (variables.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-12 text-center">
          <FileCode className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
          <p className="text-zinc-500 dark:text-zinc-400">
            No variables to export. Add some in the Editor tab first.
          </p>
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
        {/* Format selector */}
        <div className="flex items-center gap-2 p-4 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">
          {formats.map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setActiveFormat(fmt.id)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                activeFormat === fmt.id
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                  : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        {/* Preview */}
        <pre className="p-4 font-mono text-sm text-zinc-800 dark:text-zinc-200 overflow-x-auto max-h-96 overflow-y-auto">
          {content}
        </pre>

        {/* Actions */}
        <div className="flex items-center gap-2 p-4 border-t border-zinc-200 dark:border-zinc-800">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
      </div>
    </motion.div>
  );
}
