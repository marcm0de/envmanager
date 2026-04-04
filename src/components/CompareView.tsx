"use client";

import { useState } from "react";
import { useEnvStore } from "@/store/env-store";
import { compareEnvs, parseEnv } from "@/lib/env-parser";
import { motion } from "framer-motion";
import { ArrowLeftRight, CheckCircle, XCircle, AlertTriangle, ArrowDown } from "lucide-react";

/** Simple character-level diff for short strings — highlights changed spans */
function inlineDiff(a: string, b: string): { left: React.ReactNode; right: React.ReactNode } {
  // Find common prefix
  let prefixLen = 0;
  while (prefixLen < a.length && prefixLen < b.length && a[prefixLen] === b[prefixLen]) {
    prefixLen++;
  }
  // Find common suffix (from end, but don't overlap with prefix)
  let suffixLen = 0;
  while (
    suffixLen < a.length - prefixLen &&
    suffixLen < b.length - prefixLen &&
    a[a.length - 1 - suffixLen] === b[b.length - 1 - suffixLen]
  ) {
    suffixLen++;
  }

  const prefix = a.slice(0, prefixLen);
  const aMid = a.slice(prefixLen, a.length - suffixLen);
  const bMid = b.slice(prefixLen, b.length - suffixLen);
  const suffix = a.slice(a.length - suffixLen);

  return {
    left: (
      <>
        <span className="text-zinc-500 dark:text-zinc-400">{prefix}</span>
        {aMid && (
          <span className="bg-red-200 dark:bg-red-900/50 text-red-700 dark:text-red-300 px-0.5 rounded-sm font-bold">
            {aMid}
          </span>
        )}
        <span className="text-zinc-500 dark:text-zinc-400">{suffix}</span>
      </>
    ),
    right: (
      <>
        <span className="text-zinc-500 dark:text-zinc-400">{prefix}</span>
        {bMid && (
          <span className="bg-green-200 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-0.5 rounded-sm font-bold">
            {bMid}
          </span>
        )}
        <span className="text-zinc-500 dark:text-zinc-400">{suffix}</span>
      </>
    ),
  };
}

export default function CompareView() {
  const { compareLeft, compareRight, setCompareLeft, setCompareRight } = useEnvStore();
  const [compared, setCompared] = useState(false);

  const leftVars = parseEnv(compareLeft);
  const rightVars = parseEnv(compareRight);
  const result = compareEnvs(leftVars, rightVars);
  const hasContent = compareLeft.trim() && compareRight.trim();

  const totalDiffs = result.different.length + result.onlyInLeft.length + result.onlyInRight.length;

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

          {/* All-identical message */}
          {totalDiffs === 0 && result.same.length > 0 && (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 text-center">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Files are identical — all {result.same.length} variables match!
              </p>
            </div>
          )}

          {/* Different values — with inline character diff */}
          {result.different.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-yellow-50 dark:bg-yellow-950/20">
                <h3 className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">Different Values</h3>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {result.different.map((d) => {
                  const diff = inlineDiff(d.leftValue, d.rightValue);
                  return (
                    <div key={d.key} className="px-4 py-3">
                      <div className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{d.key}</div>
                      <div className="space-y-1.5">
                        {/* Left value */}
                        <div className="flex items-start gap-2">
                          <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-[10px] font-bold text-red-600 dark:text-red-400">L</span>
                          <div className="flex-1 font-mono text-sm bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 px-3 py-1.5 rounded-lg break-all">
                            {diff.left}
                          </div>
                        </div>
                        {/* Arrow */}
                        <div className="flex justify-center">
                          <ArrowDown className="w-3 h-3 text-zinc-400" />
                        </div>
                        {/* Right value */}
                        <div className="flex items-start gap-2">
                          <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-[10px] font-bold text-green-600 dark:text-green-400">R</span>
                          <div className="flex-1 font-mono text-sm bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40 px-3 py-1.5 rounded-lg break-all">
                            {diff.right}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {result.onlyInLeft.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-blue-50 dark:bg-blue-950/20">
                <h3 className="text-sm font-semibold text-blue-700 dark:text-blue-400">Only in Left</h3>
              </div>
              <div className="px-4 py-3 space-y-1.5">
                {result.onlyInLeft.map((v) => (
                  <div key={v.key} className="flex items-center gap-2 font-mono text-sm">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">{v.key}</span>
                    <span className="text-zinc-400">=</span>
                    <span className="text-zinc-700 dark:text-zinc-300 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.onlyInRight.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-purple-50 dark:bg-purple-950/20">
                <h3 className="text-sm font-semibold text-purple-700 dark:text-purple-400">Only in Right</h3>
              </div>
              <div className="px-4 py-3 space-y-1.5">
                {result.onlyInRight.map((v) => (
                  <div key={v.key} className="flex items-center gap-2 font-mono text-sm">
                    <span className="text-purple-600 dark:text-purple-400 font-semibold">{v.key}</span>
                    <span className="text-zinc-400">=</span>
                    <span className="text-zinc-700 dark:text-zinc-300 bg-purple-50 dark:bg-purple-950/20 px-2 py-0.5 rounded">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
