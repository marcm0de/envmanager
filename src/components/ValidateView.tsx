"use client";

import { useState } from "react";
import { validateEnv } from "@/lib/env-parser";
import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, XCircle, CheckCircle } from "lucide-react";

export default function ValidateView() {
  const [content, setContent] = useState("");
  const [validated, setValidated] = useState(false);
  const issues = validateEnv(content);
  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity === "warning");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Validate .env Format
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          Detects common issues: spaces around &quot;=&quot;, missing quotes, duplicate keys, invalid key names
        </p>
        <textarea
          value={content}
          onChange={(e) => { setContent(e.target.value); setValidated(false); }}
          placeholder="Paste .env content to validate..."
          className="w-full h-48 p-4 font-mono text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />
        <button
          onClick={() => setValidated(true)}
          disabled={!content.trim()}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
        >
          <ShieldCheck className="w-4 h-4" />
          Validate
        </button>
      </div>

      {validated && content.trim() && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 space-y-3"
        >
          {issues.length === 0 ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 text-center">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                No issues found! Your .env file looks good.
              </p>
            </div>
          ) : (
            <>
              <div className="flex gap-3 text-sm">
                {errors.length > 0 && (
                  <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                    <XCircle className="w-4 h-4" /> {errors.length} error{errors.length !== 1 ? "s" : ""}
                  </span>
                )}
                {warnings.length > 0 && (
                  <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                    <AlertTriangle className="w-4 h-4" /> {warnings.length} warning{warnings.length !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              {issues.map((issue, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${
                    issue.severity === "error"
                      ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800"
                      : "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800"
                  }`}
                >
                  {issue.severity === "error" ? (
                    <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      Line {issue.line}
                      {issue.key && <span className="font-mono ml-1 text-zinc-600 dark:text-zinc-400">({issue.key})</span>}
                    </span>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{issue.message}</p>
                  </div>
                </div>
              ))}
            </>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
