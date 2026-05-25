"use client";

import React from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "idle" | "offline";
}

interface ActiveOperatorsProps {
  teamMembers: TeamMember[];
  addMockTeamMember: () => void;
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

export default function ActiveOperators({
  teamMembers,
  addMockTeamMember,
  setTeamMembers,
  triggerNotification,
}: ActiveOperatorsProps) {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header card with Add Operator button */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Authorized Catalyst Personnel</h3>
            <p className="text-xs text-slate-500 mt-1">Operators currently validated to make global configuration changes.</p>
          </div>
          
          <button
            onClick={addMockTeamMember}
            className="bg-brand-blue hover:bg-brand-purple text-white font-semibold text-xs px-4.5 py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-brand-blue/20 transition-all duration-200 cursor-pointer"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Mock Operator</span>
          </button>
        </div>

        {/* Team members list grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="relative glass-panel-heavy p-5 rounded-2xl hover:scale-[1.01] hover:shadow-md transition-all duration-200 border border-slate-100">
              {/* Interactive Remove button */}
              <button
                onClick={() => {
                  if (member.id === "1") {
                    triggerNotification("Cannot remove lead creator.", "info");
                    return;
                  }
                  setTeamMembers((prev) => prev.filter((m) => m.id !== member.id));
                  triggerNotification(`Revoked access for operator: ${member.name}`);
                }}
                title="Revoke Control Key"
                className="absolute top-4 right-4 h-6 w-6 text-slate-300 hover:text-brand-red hover:bg-rose-50 rounded-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h10m-3-3H8m0 0l-3-3m3 3l3-3" />
                </svg>
              </button>

              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-sm select-none shadow-sm">
                  {member.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{member.name}</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{member.role}</p>
                </div>
              </div>

              {/* Operator status */}
              <div className="mt-4 pt-3.5 border-t border-slate-50 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-400">Status</span>
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${
                    member.status === "online" ? "bg-brand-green" : "bg-brand-yellow"
                  }`}></span>
                  <span className={member.status === "online" ? "text-brand-green" : "text-brand-yellow"}>
                    {member.status === "online" ? "Online" : "Idle"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
