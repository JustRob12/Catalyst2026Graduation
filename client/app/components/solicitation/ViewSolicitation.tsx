"use client";

import React, { useState, useEffect } from "react";

interface BookletRegistration {
  id: string;
  program: string;
  studentName: string;
  studentId: string;
  serialRange: string;
  dateReturned: string;
  amount: number;
  campusId?: number;
  startSerial?: string;
}

interface ViewSolicitationProps {
  registeredBooklets: BookletRegistration[];
  setRegisteredBooklets: React.Dispatch<React.SetStateAction<BookletRegistration[]>>;
  triggerNotification: (text: string, type?: "success" | "info") => void;
  setDeletingRecord: (booklet: BookletRegistration) => void;
  setEditingRecord: (booklet: BookletRegistration) => void;
}

// Extract initials for premium avatar badges
const getInitials = (name: string) => {
  if (!name) return "ST";
  const clean = name.replace(/\(.*?\)/g, "").replace(/[^a-zA-Z\s,]/g, "");
  const parts = clean.split(",");
  if (parts.length >= 2) {
    const last = parts[0].trim();
    const first = parts[1].trim();
    return ((first[0] || "") + (last[0] || "")).toUpperCase();
  }
  const words = clean.trim().split(/\s+/);
  if (words.length >= 2) {
    return ((words[0][0] || "") + (words[1][0] || "")).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

// Return a matching harmonic brand color theme class
const getAvatarColor = (initials: string) => {
  const code = (initials.charCodeAt(0) || 0) + (initials.charCodeAt(1) || 0);
  const styles = [
    "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
    "bg-brand-purple/10 text-brand-purple border-brand-purple/20",
    "bg-brand-green/10 text-brand-green border-brand-green/20",
    "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20",
    "bg-brand-red/10 text-brand-red border-brand-red/20",
  ];
  return styles[code % styles.length];
};

export default function ViewSolicitation({
  registeredBooklets,
  setRegisteredBooklets,
  triggerNotification,
  setDeletingRecord,
  setEditingRecord,
}: ViewSolicitationProps) {
  const [soliSearch, setSoliSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Reset pagination page to 1 when the user performs a search
  useEffect(() => {
    setCurrentPage(1);
  }, [soliSearch]);

  const filtered = registeredBooklets.filter((b) => 
    b.studentName.toLowerCase().includes(soliSearch.toLowerCase()) || 
    b.studentId.includes(soliSearch) ||
    b.serialRange.includes(soliSearch) ||
    b.program.toLowerCase().includes(soliSearch.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const activePage = Math.min(currentPage, Math.max(1, totalPages));
  const startIndex = (activePage - 1) * itemsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Spacious Database Table Board - Redesigned Premium Glass Panel */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-xl w-full border border-white/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">Graduation Booklets Catalog</h3>
            <p className="text-xs text-slate-500 mt-1">Review active student solicitation returns, total collections, and database entries.</p>
          </div>

          {/* Search filter for list - Custom focused highlight */}
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search Student, ID, Serials..."
              value={soliSearch}
              onChange={(e) => setSoliSearch(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-300 shadow-inner"
            />
          </div>
        </div>

        {/* Large wide table layout for desktop, cards layout for mobile */}
        {filtered.length > 0 ? (
          <>
            {/* Scrollable Table View - Clean Premium layout */}
            <div className="w-full overflow-x-auto">
              <table className="min-w-[950px] w-full divide-y divide-slate-100/60 text-left">
                <thead>
                  <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/60 rounded-2xl whitespace-nowrap">
                    <th className="px-6 py-4">Student Details</th>
                    <th className="px-6 py-4">Student ID</th>
                    <th className="px-6 py-4">Program</th>
                    <th className="px-6 py-4">Serial Range</th>
                    <th className="px-6 py-4">Date Returned</th>
                    <th className="px-6 py-4">Amount Paid</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50/80 text-xs font-semibold text-slate-700">
                  {paginated.map((booklet) => {
                    const initials = getInitials(booklet.studentName);
                    const colorClass = getAvatarColor(initials);
                    return (
                      <tr key={booklet.id} className="hover:bg-slate-50/40 transition-all duration-200 group whitespace-nowrap">
                        <td className="px-6 py-4.5 flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-full border flex items-center justify-center text-[10px] font-extrabold shadow-sm ${colorClass}`}>
                            {initials}
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-800 group-hover:text-brand-purple transition-colors whitespace-nowrap">{booklet.studentName}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4.5 font-semibold text-slate-500 tracking-wide whitespace-nowrap">{booklet.studentId}</td>
                        <td className="px-6 py-4.5 whitespace-nowrap">
                          <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-blue/10 text-brand-blue border border-brand-blue/20 select-none">
                            {booklet.program}
                          </span>
                        </td>
                        <td className="px-6 py-4.5 text-slate-600 tracking-wider font-semibold whitespace-nowrap">{booklet.serialRange}</td>
                        <td className="px-6 py-4.5 text-slate-500 font-medium whitespace-nowrap">{booklet.dateReturned}</td>
                        <td className="px-6 py-4.5 text-brand-green font-extrabold tracking-wide text-sm whitespace-nowrap">₱{Number(booklet.amount || 0).toFixed(2)}</td>
                        <td className="px-6 py-4.5 text-right whitespace-nowrap">
                          <button
                            onClick={() => setEditingRecord(booklet)}
                            className="px-3.5 py-1.5 bg-brand-blue/10 hover:bg-brand-blue border border-brand-blue/20 text-brand-blue hover:text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer mr-2"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setDeletingRecord(booklet)}
                            className="px-3.5 py-1.5 bg-rose-50/50 hover:bg-rose-600 border border-rose-200/50 text-rose-600 hover:text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md hover:shadow-rose-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Premium Pagination Footer */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6 mt-6 select-none animate-fade-in-up">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Showing <span className="text-brand-purple font-mono">{startIndex + 1}</span> to{" "}
                  <span className="text-brand-purple font-mono">
                    {Math.min(startIndex + itemsPerPage, filtered.length)}
                  </span>{" "}
                  of <span className="text-slate-600 font-mono">{filtered.length}</span> records
                </span>

                <div className="flex items-center gap-1.5">
                  {/* Previous page trigger */}
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={activePage === 1}
                    className="h-9 px-3.5 bg-white border border-slate-200 hover:border-brand-purple hover:text-brand-purple text-slate-500 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40 disabled:pointer-events-none disabled:border-slate-100 disabled:text-slate-300 select-none shadow-sm"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Prev</span>
                  </button>

                  {/* Array indexing mapped to page numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                    const isSelected = activePage === p;
                    return (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`h-9 w-9 rounded-xl text-xs font-black transition-all cursor-pointer select-none shadow-sm ${
                          isSelected
                            ? "bg-brand-purple text-white shadow-md shadow-brand-purple/20 border border-brand-purple"
                            : "bg-white border border-slate-200 text-slate-600 hover:border-brand-purple hover:text-brand-purple"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}

                  {/* Next page trigger */}
                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={activePage === totalPages}
                    className="h-9 px-3.5 bg-white border border-slate-200 hover:border-brand-purple hover:text-brand-purple text-slate-500 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40 disabled:pointer-events-none disabled:border-slate-100 disabled:text-slate-300 select-none shadow-sm"
                  >
                    <span>Next</span>
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 text-slate-400 text-xs font-medium border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
            No solicitation records matched your search query.
          </div>
        )}
      </div>
    </div>
  );
}
