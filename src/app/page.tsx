"use client";

import { useEnvStore } from "@/store/env-store";
import Header from "@/components/Header";
import EnvEditor from "@/components/EnvEditor";
import CompareView from "@/components/CompareView";
import ValidateView from "@/components/ValidateView";
import ExportView from "@/components/ExportView";
import TemplatesView from "@/components/TemplatesView";
import GroupView from "@/components/GroupView";

export default function Home() {
  const activeTab = useEnvStore((s) => s.activeTab);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors">
      <Header />
      <main className="px-4 py-8">
        {activeTab === "editor" && <EnvEditor />}
        {activeTab === "compare" && <CompareView />}
        {activeTab === "validate" && <ValidateView />}
        {activeTab === "export" && <ExportView />}
        {activeTab === "templates" && <TemplatesView />}
        {activeTab === "groups" && <GroupView />}
      </main>
      <footer className="text-center pb-6 text-xs text-zinc-400 dark:text-zinc-600">
        100% client-side — no data ever leaves your browser
      </footer>
    </div>
  );
}
