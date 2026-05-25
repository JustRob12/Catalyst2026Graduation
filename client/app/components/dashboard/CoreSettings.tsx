"use client";

import React from "react";

interface CoreSettingsProps {
  settings: {
    realtimeSync: boolean;
    mfaEnabled: boolean;
    developerMode: boolean;
    verboseLogs: boolean;
  };
  setSettings: React.Dispatch<React.SetStateAction<{
    realtimeSync: boolean;
    mfaEnabled: boolean;
    developerMode: boolean;
    verboseLogs: boolean;
  }>>;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

export default function CoreSettings({
  settings,
  setSettings,
  triggerNotification,
}: CoreSettingsProps) {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-sm max-w-2xl">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-800">Operational Flags & Configuration</h3>
          <p className="text-xs text-slate-500 mt-1">Configure development hooks and core application states.</p>
        </div>

        <div className="space-y-6">
          {/* Settings Item 1 */}
          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Real-time Metric Sync</h4>
              <p className="text-xs text-slate-500 mt-1">Allows the background thread to automatically stream logs.</p>
            </div>
            
            <button
              onClick={() => {
                setSettings((prev) => ({ ...prev, realtimeSync: !prev.realtimeSync }));
                triggerNotification(settings.realtimeSync ? "Real-time sync paused." : "Real-time sync enabled.");
              }}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                settings.realtimeSync ? "bg-brand-blue" : "bg-slate-200"
              }`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.realtimeSync ? "translate-x-5" : "translate-x-0"
              }`}></span>
            </button>
          </div>

          {/* Settings Item 2 */}
          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Two-Factor Encryption (MFA)</h4>
              <p className="text-xs text-slate-500 mt-1">Enforce strict login verification with hardware-bound tokens.</p>
            </div>
            
            <button
              onClick={() => {
                setSettings((prev) => ({ ...prev, mfaEnabled: !prev.mfaEnabled }));
                triggerNotification(settings.mfaEnabled ? "MFA disabled." : "MFA enabled. Code token required on next sign-in.");
              }}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                settings.mfaEnabled ? "bg-brand-blue" : "bg-slate-200"
              }`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.mfaEnabled ? "translate-x-5" : "translate-x-0"
              }`}></span>
            </button>
          </div>

          {/* Settings Item 3 */}
          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Developer Sandbox Mode</h4>
              <p className="text-xs text-slate-500 mt-1">Grants terminal sandbox permission controls directly to active consoles.</p>
            </div>
            
            <button
              onClick={() => {
                setSettings((prev) => ({ ...prev, developerMode: !prev.developerMode }));
                triggerNotification("Developer Sandbox Mode changed.");
              }}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                settings.developerMode ? "bg-brand-blue" : "bg-slate-200"
              }`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.developerMode ? "translate-x-5" : "translate-x-0"
              }`}></span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            onClick={() => {
              triggerNotification("Settings database synchronized successfully.");
            }}
            className="bg-brand-blue hover:bg-brand-purple text-white font-semibold text-xs px-4.5 py-2.5 rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
          >
            Save & Flush Cache
          </button>
        </div>
      </div>
    </div>
  );
}
