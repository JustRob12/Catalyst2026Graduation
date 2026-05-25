"use client";

import React, { useState } from "react";

interface DummyLayout {
  id: string;
  title: string;
  pages: number;
  creator: string;
  status: "Draft" | "Review" | "Approved";
  lastModified: string;
}

interface DummyMakingProps {
  dummyLayouts: DummyLayout[];
  setDummyLayouts: React.Dispatch<React.SetStateAction<DummyLayout[]>>;
  dummyInitialized: boolean;
  setDummyInitialized: (val: boolean) => void;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

export default function DummyMaking({
  dummyLayouts,
  setDummyLayouts,
  dummyInitialized,
  setDummyInitialized,
  triggerNotification,
}: DummyMakingProps) {
  const [dummySearch, setDummySearch] = useState("");

  const initializeDummies = () => {
    setDummyLayouts([
      { id: "1", title: "BSIT Graduands Section - Group A", pages: 12, creator: "Rob Prisoris", status: "Approved", lastModified: "Just now" },
      { id: "2", title: "Faculty Honors Layout Template", pages: 8, creator: "Aria Sterling", status: "Review", lastModified: "2 hours ago" },
      { id: "3", title: "BSCS Batch Yearbook Profile Sheets", pages: 32, creator: "Devin Zhao", status: "Draft", lastModified: "Yesterday" },
    ]);
    setDummyInitialized(true);
    triggerNotification("Dummy compiling board initialized.");
  };

  const addMockDummy = () => {
    const titles = [
      "BSBA Graduation Dummy Sheet",
      "Academic Achievements Panel Layout",
      "BSHM Student Directory Compilation",
      "Yearbook Sponsor Tribute Page v3",
    ];
    const creators = ["Rob Prisoris", "Aria Sterling", "Devin Zhao"];
    
    const randomTitle = titles[Math.floor(Math.random() * titles.length)];
    const randomCreator = creators[Math.floor(Math.random() * creators.length)];
    const randomPages = Math.floor(Math.random() * 20) + 4;
    
    const newLayout: DummyLayout = {
      id: Date.now().toString(),
      title: randomTitle,
      pages: randomPages,
      creator: randomCreator,
      status: "Draft",
      lastModified: "Just now",
    };

    setDummyLayouts((prev) => [newLayout, ...prev]);
    triggerNotification(`Initialized dummy sheet: ${randomTitle}`);
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header section */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Dummy Making Board</h3>
            <p className="text-xs text-slate-500 mt-1">Initialize, format, and organize book and yearbook compile dummies.</p>
          </div>
          {dummyInitialized && (
            <button
              onClick={addMockDummy}
              className="bg-brand-blue hover:bg-brand-purple text-white font-semibold text-xs px-4.5 py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-brand-blue/25 transition-all duration-200 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Layout Dummy</span>
            </button>
          )}
        </div>

        {/* BOARD STATE: EMPTY WORKSPACE */}
        {!dummyInitialized && (
          <div className="mt-8 flex flex-col items-center justify-center text-center p-12 bg-brand-purple/5 rounded-3xl border border-dashed border-brand-purple/20 max-w-2xl mx-auto">
            {/* SVG Layout Icon Animation */}
            <div className="h-20 w-20 bg-brand-purple/10 text-brand-purple rounded-full flex items-center justify-center mb-5 animate-pulse">
              <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            
            <h3 className="text-base font-bold text-slate-800">Layout compiling workspace is empty</h3>
            <p className="text-xs text-slate-500 mt-2.5 max-w-sm leading-relaxed">
              Initialize layout compilation sheets to manage book design grids. Currently, no templates are loaded. Press the button below to initialize the compilation dummies.
            </p>

            <div className="mt-6">
              <button
                onClick={initializeDummies}
                className="bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-95 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md shadow-brand-blue/20 hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                Initialize Compilation Dummy Board
              </button>
            </div>
          </div>
        )}

        {/* BOARD STATE: COMPILE DUMMIES INITIALIZED */}
        {dummyInitialized && (
          <div className="mt-8 space-y-6">
            {/* Search and filters bar */}
            <div className="flex max-w-xs relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Filter Dummy Layouts..."
                value={dummySearch}
                onChange={(e) => setDummySearch(e.target.value)}
                className="block w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
              />
            </div>

            {/* Dummies grid cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dummyLayouts
                .filter((d) => d.title.toLowerCase().includes(dummySearch.toLowerCase()))
                .map((dummy) => (
                  <div key={dummy.id} className="glass-panel-heavy p-6 rounded-3xl hover:scale-[1.01] hover:shadow-md transition-all border border-slate-100 flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div className="h-9 w-9 bg-brand-purple/10 text-brand-purple rounded-xl flex items-center justify-center shrink-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold select-none ${
                        dummy.status === "Approved" 
                          ? "bg-emerald-50 text-brand-green border border-brand-green/20" 
                          : dummy.status === "Review"
                            ? "bg-amber-50 text-brand-yellow border border-brand-yellow/20"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}>
                        {dummy.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-800 truncate" title={dummy.title}>
                        {dummy.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                        {dummy.pages} Pages Compiled • Creator: {dummy.creator}
                      </span>
                    </div>

                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
                      <span className="text-[10px]">Modified: {dummy.lastModified}</span>
                      <button 
                        onClick={() => {
                          triggerNotification(`Configuring dummy grid settings for ${dummy.title}...`);
                        }}
                        className="text-brand-blue hover:text-brand-purple transition-colors cursor-pointer"
                      >
                        Edit Format
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
