"use client";

import { useState } from "react";
import { useEnvStore } from "@/store/env-store";
import { compareEnvs, parseEnv } from "@/lib/env-parser";
import { motion } from "framer-motion";
import { ArrowLeftRight, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

export default function CompareView() {
  const { compareLeft, compareRight, setCompareLeft, setCompareRight } = useEnvStore();
  const [compared, setCompared] = useState(false);

  const leftVars = parseEnv(compareLeft);
  const rightVars = parseEnv(compareRight);
  const result = compareEnvs(leftVars, rightVars);
  const hasContent = compareLeft.trim() && compareRight.trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            Left (.env)
          </label>
          <textarea
            value={compareLeft}
            onChange={(e) => { setCompareLeft(e.target.value); setCompared(false); }}
            placeholder="Paste first .env file..."
            className="w-full h-48 p-4 font-mono text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            Right (.env)
          </label>
          <textarea
            value={compareRight}
            onChange={(e) => { setCompareRight(e.target.value); setCompared(false); }}
            placeholder="Paste second .env file..."
            className="w-full h-48 p-4 font-mono text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
        </div>
      </div>

      <button
        onClick={() => setCompared(true)}
        disabled={!hasContent}
        className="flex items-center gap-2 mx-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors mb-6"
      >
        <ArrowLeftRight className="w-4 h-4" />
        Compare
      </button>

      {compared && hasContent && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Summary */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center">
              <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{result.same.length}</div>
              <div className="text-xs text-zinc-500">Identical</div>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center">
              <AlertTriangle className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{result.different.length}</div>
              <div className="text-xs text-zinc-500">Different Values</div>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center">
              <XCircle className="w-5 h-5 text-blue-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{result.onlyInLeft.length}</div>
              <div className="text-xs text-zinc-500">Only in Left</div>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center">
              <XCircle className="w-5 h-5 text-purple-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{result.onlyInRight.length}</div>
              <div className="text-xs text-zinc-500">Only in Right</div>
            </div>
          </div>

          {/* Details */}
          {result.different.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-yellow-50 dark:bg-yellow-950/20">
                <h3 className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">Different Values</h3>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {result.different.map((d) => (
                  <div key={d.key} className="px-4 py-3">
                    <div className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{d.key}</div>
                    <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                      <div className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 px-2 py-1 rounded truncate">← {d.leftValue}</div>
                      <div className="text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/20 px-2 py-1 rounded truncate">→ {d.rightValue}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.onlyInLeft.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-blue-50 dark:bg-blue-950/20">
                <h3 className="text-sm font-semibold text-blue-700 dark:text-blue-400">Only in Left</h3>
              </div>
              <div className="px-4 py-3 space-y-1">
                {result.onlyInLeft.map((v) => (
                  <div key={v.key} className="font-mono text-sm text-zinc-700 dark:text-zinc-300">{v.key}={v.value}</div>
                ))}
              </div>
            </div>
          )}

          {result.onlyInRight.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-purple-50 dark:bg-purple-950/20">
                <h3 className="text-sm font-semibold text-purple-700 dark:text-purple-400">Only in Right</h3>
              </div>
              <div className="px-4 py-3 space-y-1">
                {result.onlyInRight.map((v) => (
                  <div key={v.key} className="font-mono text-sm text-zinc-700 dark:text-zinc-300">{v.key}={v.value}</div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
