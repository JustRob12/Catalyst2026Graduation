"use client";

import React, { useState } from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "idle" | "offline";
}

interface SidebarProps {
  activeTab: "overview" | "analytics" | "team" | "settings" | "solicitation_add" | "solicitation_view" | "dummymaking";
  setActiveTab: (tab: "overview" | "analytics" | "team" | "settings" | "solicitation_add" | "solicitation_view" | "dummymaking") => void;
  handleLogout: () => void;
  teamMembers: TeamMember[];
  sidebarOpen: boolean;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (val: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  handleLogout,
  teamMembers,
  sidebarOpen,
  mobileSidebarOpen,
  setMobileSidebarOpen,
}: SidebarProps) {
  const [solicitationExpanded, setSolicitationExpanded] = useState(true);

  // Find lead creator if available, otherwise fallback
  const leadCreator = teamMembers.find((m) => m.id === "1") || { name: "Rob Prisoris", avatar: "RP" };

  // Premium, custom, highly professional SVG icons
  const icons = {
    overview: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    ),
    analytics: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    team: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5z" />
        <path d="M7 16.5c0-1.5 2-2.5 5-2.5s5 1 5 2.5" />
      </svg>
    ),
    solicitation: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    dummymaking: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="9" y1="6" x2="15" y2="6" />
        <line x1="9" y1="10" x2="15" y2="10" />
        <line x1="9" y1="14" x2="15" y2="14" />
      </svg>
    ),
    settings: (
      <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.5 1z" />
      </svg>
    )
  };

  const navContent = (isMobileView: boolean) => {
    const isSidebarShown = isMobileView || sidebarOpen;

    return (
      <>
        {/* Sidebar Header / Logo */}
        <div className={`h-24 flex items-center justify-center border-b border-slate-50 select-none px-4`}>
          <img 
            src="/Roberto.png" 
            alt="the catalyst Logo" 
            className={`drop-shadow-md transition-all duration-300 ${
              isSidebarShown ? "h-18 w-auto" : "h-11 w-auto"
            }`}
          />
        </div>

        {/* Navigation Tabs */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {isSidebarShown && (
            <span className="block px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 animate-fade-in-up">
              Core Interfaces
            </span>
          )}
          
          {/* 
          <button
            onClick={() => {
              setActiveTab("overview");
              if (isMobileView) setMobileSidebarOpen(false);
            }}
            title={!isSidebarShown ? "System Overview" : undefined}
            className={`group w-full flex items-center rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
              isSidebarShown ? "gap-3.5 px-4 py-3" : "justify-center py-3"
            } ${
              activeTab === "overview"
                ? "bg-brand-blue/10 text-brand-blue border-l-4 border-l-brand-blue font-semibold"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {icons.overview}
            {isSidebarShown && <span className="animate-fade-in-up">System Overview</span>}
          </button>
          */}

          <button
            onClick={() => {
              setActiveTab("analytics");
              if (isMobileView) setMobileSidebarOpen(false);
            }}
            title={!isSidebarShown ? "Real-time Analytics" : undefined}
            className={`group w-full flex items-center rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
              isSidebarShown ? "gap-3.5 px-4 py-3" : "justify-center py-3"
            } ${
              activeTab === "analytics"
                ? "bg-brand-blue/10 text-brand-blue border-l-4 border-l-brand-blue font-semibold"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {icons.analytics}
            {isSidebarShown && <span className="animate-fade-in-up">Real-time Analytics</span>}
          </button>

          {/* 
          <button
            onClick={() => {
              setActiveTab("team");
              if (isMobileView) setMobileSidebarOpen(false);
            }}
            title={!isSidebarShown ? "Active Operators" : undefined}
            className={`group w-full flex items-center rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
              isSidebarShown ? "gap-3.5 px-4 py-3" : "justify-center py-3"
            } ${
              activeTab === "team"
                ? "bg-brand-blue/10 text-brand-blue border-l-4 border-l-brand-blue font-semibold"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {icons.team}
            {isSidebarShown && <span className="animate-fade-in-up">Active Operators</span>}
          </button>
          */}

          {/* Dynamic Collapsible Solicitation */}
          <div className="space-y-1">
            <button
              onClick={() => {
                if (!isSidebarShown) {
                  setActiveTab("solicitation_add");
                } else {
                  setSolicitationExpanded(!solicitationExpanded);
                }
              }}
              title={!isSidebarShown ? "Solicitation" : undefined}
              className={`group w-full flex items-center justify-between rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
                isSidebarShown ? "px-4 py-3" : "justify-center py-3"
              } ${
                activeTab.startsWith("solicitation")
                  ? "bg-brand-blue/5 text-brand-blue font-semibold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <div className="flex items-center gap-3.5">
                {icons.solicitation}
                {isSidebarShown && <span className="animate-fade-in-up">Solicitation</span>}
              </div>
              {isSidebarShown && (
                <svg className={`h-4 w-4 transform transition-transform duration-200 ${solicitationExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </button>
            
            {solicitationExpanded && isSidebarShown && (
              <div className="pl-9 space-y-1 my-1 animate-[fade-in-up_0.15s_ease] transition-all">
                <button
                  onClick={() => {
                    setActiveTab("solicitation_add");
                    if (isMobileView) setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg font-medium text-xs transition-all cursor-pointer ${
                    activeTab === "solicitation_add"
                      ? "bg-brand-blue/10 text-brand-blue font-bold border-l-2 border-l-brand-blue"
                      : "text-slate-400 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <span>Add Record</span>
                </button>
                
                <button
                  onClick={() => {
                    setActiveTab("solicitation_view");
                    if (isMobileView) setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg font-medium text-xs transition-all cursor-pointer ${
                    activeTab === "solicitation_view"
                      ? "bg-brand-blue/10 text-brand-blue font-bold border-l-2 border-l-brand-blue"
                      : "text-slate-400 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <span>View Records</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setActiveTab("dummymaking");
              if (isMobileView) setMobileSidebarOpen(false);
            }}
            title={!isSidebarShown ? "Dummy Making" : undefined}
            className={`group w-full flex items-center rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
              isSidebarShown ? "gap-3.5 px-4 py-3" : "justify-center py-3"
            } ${
              activeTab === "dummymaking"
                ? "bg-brand-blue/10 text-brand-blue border-l-4 border-l-brand-blue font-semibold"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {icons.dummymaking}
            {isSidebarShown && <span className="animate-fade-in-up">Dummy Making</span>}
          </button>

          {/* 
          <button
            onClick={() => {
              setActiveTab("settings");
              if (isMobileView) setMobileSidebarOpen(false);
            }}
            title={!isSidebarShown ? "Core Settings" : undefined}
            className={`group w-full flex items-center rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
              isSidebarShown ? "gap-3.5 px-4 py-3" : "justify-center py-3"
            } ${
              activeTab === "settings"
                ? "bg-brand-blue/10 text-brand-blue border-l-4 border-l-brand-blue font-semibold"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {icons.settings}
            {isSidebarShown && <span className="animate-fade-in-up">Core Settings</span>}
          </button>
          */}
        </nav>

        {/* Sidebar Footer / User Info */}
        <div className="p-6 border-t border-slate-100">
          <div className={`glass-panel p-4 rounded-2xl flex items-center justify-between ${isSidebarShown ? "" : "justify-center"}`}>
            {isSidebarShown ? (
              <div className="flex items-center gap-3 overflow-hidden animate-fade-in-up">
                <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-blue/20">
                  {leadCreator.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-none">{leadCreator.name}</h4>
                  <span className="text-[10px] text-brand-purple font-semibold mt-1 block">Catalyst Admin</span>
                </div>
              </div>
            ) : (
              <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-blue/20" title={leadCreator.name}>
                {leadCreator.avatar}
              </div>
            )}
            
            {isSidebarShown && (
              <button
                onClick={handleLogout}
                title="Log Out Session"
                className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      {/* 1. DESKTOP Collapsible Sidebar */}
      <aside className={`hidden md:flex shrink-0 flex-col bg-white border-r border-slate-100 z-20 transition-all duration-300 ${sidebarOpen ? "w-72" : "w-20"}`}>
        {navContent(false)}
      </aside>

      {/* 2. MOBILE Slide-over Sidebar Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-white shadow-2xl transition-transform duration-300 md:hidden select-none ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {navContent(true)}
      </aside>
    </>
  );
}
