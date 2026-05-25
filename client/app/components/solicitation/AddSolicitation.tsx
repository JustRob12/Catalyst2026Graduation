"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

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

interface AddSolicitationProps {
  setRegisteredBooklets: React.Dispatch<React.SetStateAction<BookletRegistration[]>>;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

interface Campus {
  id: number;
  name: string;
  isExtension: boolean;
  programs: string[];
}

const campusesList: Campus[] = [
  { 
    id: 1, 
    name: "Main Campus", 
    isExtension: false, 
    programs: [
      "BSCE", "BSEE", "BSIT", "BSCS", "BSIS", "BSIndTech",
      "BSA", "BSES", "BSF", "BSFish", "BSMB", "BSAgro", "BSBio", "BSMath",
      "BEEd", "BCAEd", "BPEd", "BSNEd", "BTVTEd", "BSEd",
      "BSBA", "BPA", "BSEntrep", "BSHM", "BSTM",
      "BSN", "BSCrim", "BAComm", "BASocSci"
    ]
  },
  { id: 2, name: "Banaybanay Campus", isExtension: true, programs: ["BSIT", "BSA", "BSBA", "BTLEd"] },
  { id: 3, name: "Baganga Campus", isExtension: true, programs: ["BSIT", "BSA", "BSES", "BSAM", "BSMath", "BSCrim", "BSHM"] },
  { id: 4, name: "Cateel Campus", isExtension: true, programs: ["BEEd", "BSBA", "BSCrim", "BSAM"] },
  { id: 5, name: "San Isidro Campus", isExtension: true, programs: ["BEEd", "BSA", "BSBA", "BSCrim"] },
  { id: 6, name: "Tarragona Campus", isExtension: true, programs: ["TVET", "FUC"] }
];

const programDescriptions: Record<string, string> = {
  BSCE: "BSCE (Civil Engineering)",
  BSEE: "BSEE (Electrical Engineering)",
  BSIT: "BSIT (Information Technology)",
  BSCS: "BSCS (Computer Science)",
  BSIS: "BSIS (Information Systems)",
  BSIndTech: "BSIndTech (Industrial Technology)",
  BSA: "BSA (Agriculture)",
  BSES: "BSES (Environmental Science)",
  BSF: "BSF (Forestry)",
  BSFish: "BSFish (Fisheries)",
  BSMB: "BSMB (Marine Biology)",
  BSAgro: "BSAgro (Agroforestry)",
  BSBio: "BSBio (Biology)",
  BSMath: "BSMath (Mathematics)",
  BEEd: "BEEd (Elementary Education)",
  BCAEd: "BCAEd (Culture and Arts Education)",
  BPEd: "BPEd (Physical Education)",
  BSNEd: "BSNEd (Special Needs Education)",
  BTVTEd: "BTVTEd (Technical-Vocational Teacher Education)",
  BSEd: "BSEd (Secondary Education)",
  BTLEd: "BTLEd (Technology and Livelihood Education)",
  BSBA: "BSBA (Business Administration)",
  BPA: "BPA (Public Administration)",
  BSEntrep: "BSEntrep (Entrepreneurship)",
  BSHM: "BSHM (Hospitality Management)",
  BSTM: "BSTM (Tourism Management)",
  BSAM: "BSAM (Agribusiness Management)",
  BSN: "BSN (Nursing)",
  BSCrim: "BSCrim (Criminology)",
  BAComm: "BAComm (Arts in Communication)",
  BASocSci: "BASocSci (Arts in Sociology)",
  TVET: "TVET (Regional Tech-Vocational Certificate)",
  FUC: "FUC (Foundational Undergraduate Courses)"
};

const programIdMap: Record<string, number> = {
  BSCE: 101, BSEE: 102, BSIT: 103, BSCS: 104, BSIS: 105, BSIndTech: 106,
  BSA: 201, BSES: 202, BSF: 203, BSFish: 204, BSMB: 205, BSAgro: 206, BSBio: 207, BSMath: 208,
  BEEd: 301, BCAEd: 302, BPEd: 303, BSNEd: 304, BTVTEd: 305, BSEd: 306, BTLEd: 307,
  BSBA: 401, BPA: 402, BSEntrep: 403, BSHM: 404, BSTM: 405, BSAM: 406,
  BSN: 501, BSCrim: 601, BAComm: 701, BASocSci: 702, TVET: 901, FUC: 902
};

export default function AddSolicitation({
  setRegisteredBooklets,
  triggerNotification,
}: AddSolicitationProps) {
  // Local Form States
  const [selectedCampusId, setSelectedCampusId] = useState<number>(1);
  const [soliProgram, setSoliProgram] = useState("BSIT");
  const [stickySelection, setStickySelection] = useState<boolean>(true);
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleInitial, setMiddleInitial] = useState("");
  const [extension, setExtension] = useState("");
  const [studentId, setStudentId] = useState("");
  const [startSerial, setStartSerial] = useState("");
  const [dateReturned, setDateReturned] = useState("");
  const [soliAmount, setSoliAmount] = useState("");
  const [soliError, setSoliError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Dynamic lists filtering
  const activeCampus = campusesList.find((c) => c.id === selectedCampusId) || campusesList[0];
  const activePrograms = activeCampus.programs;

  // Auto-reset soliProgram when campus switches
  useEffect(() => {
    if (activePrograms.length > 0) {
      setSoliProgram(activePrograms[0]);
    }
  }, [selectedCampusId]);

  const handleStudentIdChange = (val: string) => {
    const clean = val.replace(/[^\d-]/g, "");
    if (clean.length === 4 && !clean.includes("-") && val.length > studentId.length) {
      setStudentId(clean + "-");
    } else if (clean.length > 9) {
      return;
    } else {
      setStudentId(clean);
    }
  };

  const handleStartSerialChange = (val: string) => {
    const clean = val.replace(/\D/g, "");
    setStartSerial(clean);
  };

  const getEndSerial = (start: string) => {
    if (!start || isNaN(Number(start))) return "";
    const startNum = parseInt(start, 10);
    const endNum = startNum + 9;
    return String(endNum).padStart(start.length, "0");
  };

  const handleSoliSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSoliError("");

    if (!lastName || !firstName || !studentId || !startSerial || !dateReturned || !soliAmount) {
      setSoliError("Please populate all required fields.");
      return;
    }

    const studentIdRegex = /^\d{4}-\d{4}$/;
    if (!studentIdRegex.test(studentId)) {
      setSoliError("Student ID must follow the format 0000-0000.");
      return;
    }

    setSubmitting(true);

    const middle = middleInitial.trim() ? " " + middleInitial.trim().toUpperCase() + "." : "";
    const ext = extension.trim() ? " (" + extension.trim() + ")" : "";
    const studentName = `${lastName.trim()}, ${firstName.trim()}${middle}${ext}`;
    const endSerial = getEndSerial(startSerial);
    const range = `${startSerial} - ${endSerial}`;
    const programId = programIdMap[soliProgram] || 103;
    const amountVal = parseFloat(soliAmount) || 0;

    try {
      const { data, error } = await supabase
        .from("solicitation_registrations")
        .insert([
          {
            student_name: studentName,
            student_id: studentId,
            campus_id: selectedCampusId,
            program_id: programId,
            start_serial: startSerial,
            end_serial: endSerial,
            date_returned: dateReturned,
            amount: amountVal,
          }
        ])
        .select();

      if (error) {
        console.error("Supabase insert error details:", error);
        setSoliError(`Database Error: ${error.message}`);
        setSubmitting(false);
        return;
      }

      const dbId = data && data[0] ? String(data[0].id) : Date.now().toString();

      const newRegistration: BookletRegistration = {
        id: dbId,
        program: soliProgram,
        studentName,
        studentId,
        serialRange: range,
        dateReturned,
        amount: amountVal,
        campusId: selectedCampusId,
        startSerial: startSerial,
      };

      setRegisteredBooklets((prev) => [newRegistration, ...prev]);
      triggerNotification(`Registered booklet range ${range} successfully in Supabase.`);
      
      // Clear form
      setLastName("");
      setFirstName("");
      setMiddleInitial("");
      setExtension("");
      setStudentId("");
      setStartSerial("");
      setDateReturned("");
      setSoliAmount("");

      if (!stickySelection) {
        setSelectedCampusId(1);
        setSoliProgram("BSCE");
      }
    } catch (err: any) {
      console.error("Supabase request failed:", err);
      setSoliError("Network sync failure. Could not connect to Supabase.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Main Registration Card Form */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-sm w-full">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-800">Add Solicitation Booklet Details</h3>
          <p className="text-xs text-slate-500 mt-1">Provide student registration metrics. All inputs are validated.</p>
        </div>

        {soliError && (
          <div className="mb-5 flex items-start gap-3 rounded-xl bg-rose-50 p-4 border border-rose-100/70 text-rose-700 animate-[shake_0.4s_ease-in-out]">
            <svg className="h-5 w-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="text-xs font-semibold leading-relaxed">
              {soliError}
            </div>
          </div>
        )}

        <form onSubmit={handleSoliSubmit} className="space-y-6">
          
          {/* Campus and Program Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-brand-blue/5 p-4 rounded-2xl border border-brand-blue/10">
            {/* Campus Selector */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="soliCampus">
                Operational Campus <span className="text-brand-red">*</span>
              </label>
              <select
                id="soliCampus"
                required
                value={selectedCampusId}
                onChange={(e) => setSelectedCampusId(Number(e.target.value))}
                className="block w-full px-4 py-3 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-sm text-slate-800 focus:outline-none transition-all duration-200 cursor-pointer font-medium"
              >
                {campusesList.map((campus) => (
                  <option key={campus.id} value={campus.id}>
                    {campus.name} {campus.isExtension ? "(Extension)" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Program Select input */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="soliProgram">
                Degree Program Offered <span className="text-brand-red">*</span>
              </label>
              <select
                id="soliProgram"
                required
                value={soliProgram}
                onChange={(e) => setSoliProgram(e.target.value)}
                className="block w-full px-4 py-3 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-sm text-slate-800 focus:outline-none transition-all duration-200 cursor-pointer font-medium"
              >
                {activePrograms.map((progCode) => (
                  <option key={progCode} value={progCode}>
                    {programDescriptions[progCode] || progCode}
                  </option>
                ))}
              </select>
            </div>

            {/* Sticky Selection Lock Checkbox */}
            <div className="md:col-span-2 flex items-center justify-between border-t border-brand-blue/10 pt-3 mt-1 select-none">
              <label className="relative flex items-center gap-2.5 cursor-pointer text-xs font-bold text-brand-purple hover:opacity-90 transition-all">
                <input
                  type="checkbox"
                  checked={stickySelection}
                  onChange={(e) => setStickySelection(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-5 w-5 rounded-lg border border-slate-300 bg-white flex items-center justify-center transition-all duration-200 peer-checked:border-brand-purple peer-checked:bg-brand-purple text-white shadow-sm">
                  <svg className="h-3.5 w-3.5 shrink-0 opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Remember & Lock Campus and Program selection after recording</span>
              </label>
              <span className="text-[9px] font-bold text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                {stickySelection ? "Locked" : "Temporary"}
              </span>
            </div>
          </div>

          {/* Student Name Grid */}
          <div className="p-4 bg-slate-50/40 rounded-2xl border border-slate-100/60 space-y-4">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student Information Details</span>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              
              {/* Last Name */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5" htmlFor="lastName">
                  Last Name <span className="text-brand-red">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="LastName"
                  className="block w-full px-3 py-2.5 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              {/* First Name */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5" htmlFor="firstName">
                  First Name <span className="text-brand-red">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Firstname"
                  className="block w-full px-3 py-2.5 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              {/* Middle Initial */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5" htmlFor="middleInitial">
                  M.I. <span className="text-slate-400 font-normal text-[9px]">(Opt)</span>
                </label>
                <input
                  id="middleInitial"
                  type="text"
                  maxLength={2}
                  value={middleInitial}
                  onChange={(e) => setMiddleInitial(e.target.value)}
                  placeholder="A"
                  className="block w-full px-3 py-2.5 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none uppercase text-center"
                />
              </div>

              {/* Extension */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5" htmlFor="extension">
                  Ext. <span className="text-slate-400 font-normal text-[9px]">(Opt)</span>
                </label>
                <input
                  id="extension"
                  type="text"
                  value={extension}
                  onChange={(e) => setExtension(e.target.value)}
                  placeholder="Jr, III"
                  className="block w-full px-3 py-2.5 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none text-center"
                />
              </div>
            </div>
          </div>

          {/* Serial Numbers, Return Date, and Amount */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Student ID */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="studentId">
                Student ID (Format: 0000-0000) <span className="text-brand-red">*</span>
              </label>
              <input
                id="studentId"
                type="text"
                required
                placeholder="0000-0000"
                value={studentId}
                onChange={(e) => handleStudentIdChange(e.target.value)}
                className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 focus:outline-none tracking-wider font-semibold transition-all duration-200"
              />
            </div>

            {/* Start Serial */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="startSerial">
                Start Serial Booklet <span className="text-brand-red">*</span>
              </label>
              <input
                id="startSerial"
                type="text"
                required
                value={startSerial}
                onChange={(e) => handleStartSerialChange(e.target.value)}
                placeholder="e.g. 000001"
                className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 focus:outline-none font-semibold"
              />
            </div>

            {/* Calculated End Serial */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2">
                Auto End Serial (10 Pages)
              </label>
              <div className="block w-full px-4 py-3 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue rounded-xl text-sm font-bold select-none">
                {getEndSerial(startSerial) ? getEndSerial(startSerial) : "Awaiting Start Serial..."}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Returned */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="dateReturned">
                Date Returned (Manual) <span className="text-brand-red">*</span>
              </label>
              <input
                id="dateReturned"
                type="date"
                required
                value={dateReturned}
                onChange={(e) => setDateReturned(e.target.value)}
                className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 focus:outline-none cursor-pointer"
              />
            </div>

            {/* Solicitation Amount */}
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="soliAmount">
                Solicitation Amount (₱) <span className="text-brand-red">*</span>
              </label>
              <input
                id="soliAmount"
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="0.00"
                value={soliAmount}
                onChange={(e) => setSoliAmount(e.target.value)}
                className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 focus:outline-none font-semibold"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-95 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md shadow-brand-blue/10 hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="h-3 w-3 animate-spin rounded-full border border-white border-t-transparent"></div>
                  <span>Writing to DB...</span>
                </>
              ) : (
                <span>Register Booklet Record</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
