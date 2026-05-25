"use client";

import React from "react";

interface SystemLog {
  id: string;
  time: string;
  type: "info" | "success" | "warning";
  message: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "idle" | "offline";
}

interface SystemOverviewProps {
  teamMembers: TeamMember[];
  wizardStep: number;
  setWizardStep: (step: number) => void;
  logs: SystemLog[];
  setLogs: React.Dispatch<React.SetStateAction<SystemLog[]>>;
  settings: {
    realtimeSync: boolean;
    mfaEnabled: boolean;
    developerMode: boolean;
    verboseLogs: boolean;
  };
  setActiveTab: (tab: "overview" | "analytics" | "team" | "settings" | "solicitation_add" | "solicitation_view" | "dummymaking") => void;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

export default function SystemOverview({
  teamMembers,
  wizardStep,
  setWizardStep,
  logs,
  setLogs,
  settings,
  setActiveTab,
  triggerNotification,
}: SystemOverviewProps) {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Welcome Alert Card styled with gorgeous multi-color brand logo gradient */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-purple via-brand-blue to-brand-green p-8 text-white shadow-xl shadow-brand-blue/15">
        {/* Decorative graphics inside header */}
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/5 blur-[40px] pointer-events-none"></div>
        <div className="absolute right-[-40px] bottom-[-40px] h-48 w-48 rounded-full bg-white/10 blur-[30px] pointer-events-none"></div>
        
        <div className="relative max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow animate-pulse"></span> System Active
          </span>
          <h3 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight">
            Welcome to the CATALYST Workspace
          </h3>
          <p className="mt-2 text-sm text-white/95 leading-relaxed">
            This is your premium administrative control panel. Optimized with a bespoke operational color matrix extracted from your brand design assets to deliver sleek control interfaces and analytics.
          </p>
        </div>
      </div>

      {/* MOCK METRICS STAT GRID - Maps directly to brand logo colors */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Metric 1 - Brand Green */}
        <div className="glass-panel p-5 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 border-l-4 border-l-brand-green">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Health</span>
            <div className="h-8 w-8 rounded-lg bg-brand-green/10 text-brand-green flex items-center justify-center">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black text-slate-800">100.0%</h3>
            <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-brand-green font-bold">
              <span className="flex h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse"></span> Nominally Active
            </div>
          </div>
        </div>

        {/* Metric 2 - Brand Blue */}
        <div className="glass-panel p-5 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 border-l-4 border-l-brand-blue">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Nodes</span>
            <div className="h-8 w-8 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black text-slate-800">4 / 4</h3>
            <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-blue h-full w-full rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Metric 3 - Brand Purple */}
        <div className="glass-panel p-5 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 border-l-4 border-l-brand-purple">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operators</span>
            <div className="h-8 w-8 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black text-slate-800">{teamMembers.length} Admin</h3>
            <div className="mt-1 flex items-center -space-x-1.5 overflow-hidden">
              {teamMembers.slice(0, 4).map((member) => (
                <div key={member.id} className="inline-block h-5.5 w-5.5 rounded-full bg-brand-purple ring-2 ring-white text-[8px] font-bold text-white flex items-center justify-center select-none" title={member.name}>
                  {member.avatar}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Metric 4 - Brand Red */}
        <div className="glass-panel p-5 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 border-l-4 border-l-brand-red">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gateway Secure</span>
            <div className="h-8 w-8 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black text-slate-800">TLS 1.3</h3>
            <div className="mt-1.5 text-[10px] text-brand-red font-bold flex items-center gap-1 select-none">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red animate-pulse"></span> High Encryption
            </div>
          </div>
        </div>
      </div>

      {/* PRIMARY CONTENT SPLIT VIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* WIZARD EMPTY-STATE CHECKLIST CONTAINER (2/3 Grid) */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800">System Integration Status</h3>
              <p className="text-xs text-slate-500 mt-1">Operational onboarding checklist and metrics wizard.</p>
            </div>
            <span className="text-xs bg-brand-blue/10 border border-brand-blue/20 text-brand-blue px-3 py-1 rounded-full font-bold select-none">
              Pending Step 3
            </span>
          </div>

          {/* Empty state illustration */}
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-brand-blue/5 rounded-2xl border border-dashed border-brand-blue/20 mb-6">
            <div className="h-16 w-16 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue mb-4 animate-pulse">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            
            <h4 className="text-sm font-bold text-slate-800">Workspace is empty and ready for deployment</h4>
            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Core layers are established. To initiate complete analytics metrics and activate active graphs, populate your mock workspace widgets now.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  setWizardStep(4);
                  triggerNotification("Mock telemetry systems configured.");
                }}
                className="bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-90 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-md shadow-brand-blue/20 transition-all duration-200 cursor-pointer"
              >
                Populate Telemetry Widgets
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4.5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                View System Flags
              </button>
            </div>
          </div>

          {/* Interactive Steps indicators */}
          <div className="space-y-4">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Onboarding Progress</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl border border-brand-green/20 bg-brand-green/5 text-brand-green text-xs font-semibold">
                <div className="h-5 w-5 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0 font-bold">✓</div>
                <span className="truncate">Sign-In Configured</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-xl border border-brand-green/20 bg-brand-green/5 text-brand-green text-xs font-semibold">
                <div className="h-5 w-5 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0 font-bold">✓</div>
                <span className="truncate">System Assets Ready</span>
              </div>

              <div className={`flex items-center gap-3 p-3 rounded-xl border text-xs font-semibold transition-colors ${
                wizardStep >= 4 
                  ? "border-brand-green/20 bg-brand-green/5 text-brand-green" 
                  : "border-brand-blue/20 bg-brand-blue/5 text-brand-blue"
              }`}>
                <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 font-bold ${
                  wizardStep >= 4 ? "bg-brand-green/10 text-brand-green" : "bg-brand-blue/10 text-brand-blue"
                }`}>
                  {wizardStep >= 4 ? "✓" : "3"}
                </div>
                <span className="truncate">{wizardStep >= 4 ? "Telemetry Hooked" : "Widget Activation"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SYSTEM LOGGER PANEL (1/3 Grid) */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col shadow-sm max-h-[500px]">
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-800">Operational Log Feed</h3>
            <p className="text-xs text-slate-500 mt-1">Real-time gateway transactions and heartbeats.</p>
          </div>

          {/* Logs Scroller body */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 my-2 min-h-64">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-2 text-xs leading-relaxed animate-fade-in-up">
                <span className="font-mono text-slate-400 select-none">{log.time}</span>
                <div>
                  <span className={`inline-block h-1.5 w-1.5 rounded-full mr-2 ${
                    log.type === "success" ? "bg-brand-green" : log.type === "warning" ? "bg-brand-yellow" : "bg-brand-purple"
                  }`}></span>
                  <span className="font-medium text-slate-700">{log.message}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between">
            <span className="text-[10px] font-bold text-brand-purple/70 tracking-wide select-none">
              {settings.realtimeSync ? "STREAMING LIVE" : "SYNC PAUSED"}
            </span>
            <button
              onClick={() => {
                setLogs((prev) => [
                  {
                    id: Date.now().toString(),
                    time: new Date().toTimeString().split(" ")[0],
                    type: "info",
                    message: "Manual administrator check-in event triggered.",
                  },
                  ...prev,
                ]);
                triggerNotification("Triggered manual log ping.");
              }}
              className="text-[11px] font-bold text-brand-blue hover:text-brand-purple transition-colors cursor-pointer"
            >
              Ping Log Trigger
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
