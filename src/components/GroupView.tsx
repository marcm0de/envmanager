"use client";

import { useMemo, useState } from "react";
import { useEnvStore } from "@/store/env-store";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Database,
  Shield,
  Cloud,
  Mail,
  Globe,
  Server,
  Key,
  Settings,
  Layers,
} from "lucide-react";
import { serializeEnv } from "@/lib/env-parser";
import type { EnvVariable } from "@/lib/env-parser";

interface VarGroup {
  prefix: string;
  label: string;
  icon: React.ReactNode;
  variables: EnvVariable[];
  color: string;
}

const PREFIX_META: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  DB_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  DATABASE_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  MONGO_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  POSTGRES_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  MYSQL_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  REDIS_: { label: "Database", icon: <Database className="w-4 h-4" />, color: "text-blue-400 bg-blue-500/10 border-blue-500/30" },
  AUTH_: { label: "Authentication", icon: <Shield className="w-4 h-4" />, color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  JWT_: { label: "Authentication", icon: <Shield className="w-4 h-4" />, color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  SESSION_: { label: "Authentication", icon: <Shield className="w-4 h-4" />, color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  OAUTH_: { label: "Authentication", icon: <Shield className="w-4 h-4" />, color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
  AWS_: { label: "AWS", icon: <Cloud className="w-4 h-4" />, color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  S3_: { label: "AWS S3", icon: <Cloud className="w-4 h-4" />, color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  GCP_: { label: "Google Cloud", icon: <Cloud className="w-4 h-4" />, color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  AZURE_: { label: "Azure", icon: <Cloud className="w-4 h-4" />, color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  SMTP_: { label: "Email", icon: <Mail className="w-4 h-4" />, color: "text-pink-400 bg-pink-500/10 border-pink-500/30" },
  MAIL_: { label: "Email", icon: <Mail className="w-4 h-4" />, color: "text-pink-400 bg-pink-500/10 border-pink-500/30" },
  EMAIL_: { label: "Email", icon: <Mail className="w-4 h-4" />, color: "text-pink-400 bg-pink-500/10 border-pink-500/30" },
  API_: { label: "API", icon: <Globe className="w-4 h-4" />, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  APP_: { label: "App Config", icon: <Settings className="w-4 h-4" />, color: "text-zinc-400 bg-zinc-500/10 border-zinc-500/30" },
  NEXT_PUBLIC_: { label: "Next.js Public", icon: <Globe className="w-4 h-4" />, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  VITE_: { label: "Vite Public", icon: <Globe className="w-4 h-4" />, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  STRIPE_: { label: "Stripe", icon: <Key className="w-4 h-4" />, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30" },
  FIREBASE_: { label: "Firebase", icon: <Server className="w-4 h-4" />, color: "text-orange-400 bg-orange-500/10 border-orange-500/30" },
  DOCKER_: { label: "Docker", icon: <Server className="w-4 h-4" />, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30" },
};

function detectGroups(variables: EnvVariable[]): VarGroup[] {
  const nonComment = variables.filter((v) => !v.isComment);
  const grouped = new Map<string, EnvVariable[]>();
  const ungrouped: EnvVariable[] = [];

  for (const v of nonComment) {
    let matched = false;

    // Try known prefixes (longest first for specificity)
    const sortedPrefixes = Object.keys(PREFIX_META).sort((a, b) => b.length - a.length);
    for (const prefix of sortedPrefixes) {
      if (v.key.startsWith(prefix)) {
        const existing = grouped.get(prefix) || [];
        existing.push(v);
        grouped.set(prefix, existing);
        matched = true;
        break;
      }
    }

    if (!matched) {
      // Auto-detect by underscore prefix with 2+ members
      const parts = v.key.split("_");
      if (parts.length >= 2) {
        const autoPrefix = parts[0] + "_";
        const existing = grouped.get(autoPrefix) || [];
        existing.push(v);
        grouped.set(autoPrefix, existing);
      } else {
        ungrouped.push(v);
      }
    }
  }

  const groups: VarGroup[] = [];

  // Sort by known prefixes first, then auto-detected
  for (const [prefix, vars] of grouped) {
    if (vars.length < 2 && !PREFIX_META[prefix]) {
      ungrouped.push(...vars);
      continue;
    }

    const meta = PREFIX_META[prefix];
    groups.push({
      prefix,
      label: meta?.label || `${prefix.replace(/_$/, "")} Config`,
      icon: meta?.icon || <Layers className="w-4 h-4" />,
      variables: vars,
      color: meta?.color || "text-zinc-400 bg-zinc-500/10 border-zinc-500/30",
    });
  }

  if (ungrouped.length > 0) {
    groups.push({
      prefix: "__other__",
      label: "Other",
      icon: <Settings className="w-4 h-4" />,
      variables: ungrouped,
      color: "text-zinc-400 bg-zinc-500/10 border-zinc-500/30",
    });
  }

  // Sort: known prefixes first, then by size
  groups.sort((a, b) => {
    const aKnown = PREFIX_META[a.prefix] ? 0 : 1;
    const bKnown = PREFIX_META[b.prefix] ? 0 : 1;
    if (aKnown !== bKnown) return aKnown - bKnown;
    return b.variables.length - a.variables.length;
  });

  return groups;
}

function GroupCard({ group }: { group: VarGroup }) {
  const [expanded, setExpanded] = useState(true);
  const [showValues, setShowValues] = useState(false);
  const colorClasses = group.color.split(" ");

  const handleCopyGroup = () => {
    const content = serializeEnv(group.variables);
    navigator.clipboard.writeText(content);
  };

  return (
    <div className={`rounded-xl border ${colorClasses[2] || "border-zinc-700"} overflow-hidden`}>
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full flex items-center justify-between p-3 ${colorClasses[1] || "bg-zinc-800"} transition-colors hover:opacity-90`}
      >
        <div className="flex items-center gap-2">
          <span className={colorClasses[0]}>{group.icon}</span>
          <span className={`text-sm font-semibold ${colorClasses[0]}`}>
            {group.label}
          </span>
          <span className="text-xs text-zinc-500 font-mono">
            ({group.variables.length})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setShowValues(!showValues); }}
            className="p-1 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            {showValues ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleCopyGroup(); }}
            className="p-1 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          {expanded ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
        </div>
      </button>

      {/* Body */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="divide-y divide-zinc-800"
          >
            {group.variables.map((v) => (
              <div
                key={v.id}
                className="flex items-center gap-3 px-3 py-2 font-mono text-xs hover:bg-zinc-800/30 transition-colors"
              >
                <span className="text-zinc-300 font-medium min-w-[140px] truncate">
                  {v.key}
                </span>
                <span className="text-zinc-500">=</span>
                <span className="text-zinc-400 truncate flex-1">
                  {showValues ? v.value : "•".repeat(Math.min(v.value.length || 8, 20))}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GroupView() {
  const variables = useEnvStore((s) => s.variables);
  const groups = useMemo(() => detectGroups(variables), [variables]);

  if (variables.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <Layers className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-zinc-400 mb-2">No Variables to Group</h3>
        <p className="text-sm text-zinc-500">
          Go to the Editor tab and paste your .env content first, then come back here to see them organized by prefix.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Variable Groups</h2>
          <p className="text-sm text-zinc-500">
            Auto-detected {groups.length} group{groups.length !== 1 ? "s" : ""} from {variables.filter((v) => !v.isComment).length} variables
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {groups.map((group) => (
          <GroupCard key={group.prefix} group={group} />
        ))}
      </div>
    </div>
  );
}
