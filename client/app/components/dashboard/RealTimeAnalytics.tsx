"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

interface RealTimeAnalyticsProps {
  timeRange: "24h" | "7d" | "30d";
  setTimeRange: (range: "24h" | "7d" | "30d") => void;
  getChartPath?: () => string;
  getChartLine?: () => string;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

// 1. Static Metadata seed listings matching database constraints
const campusesList = [
  { id: 1, name: "Main Campus" },
  { id: 2, name: "Banaybanay Campus" },
  { id: 3, name: "Baganga Campus" },
  { id: 4, name: "Cateel Campus" },
  { id: 5, name: "San Isidro Campus" },
  { id: 6, name: "Tarragona Campus" },
];

const facultiesList = [
  { id: 1, code: "FaCET", name: "Computing, Engineering, & Technology (FaCET)" },
  { id: 2, code: "FALS", name: "Agriculture and Life Sciences (FALS)" },
  { id: 3, code: "FTEd", name: "Teacher Education (FTEd)" },
  { id: 4, code: "FBM", name: "Business Management & Governance (FBM)" },
  { id: 5, code: "FNAHS", name: "Nursing and Allied Health Sciences (FNAHS)" },
  { id: 6, code: "FCJE", name: "Criminal Justice Education (FCJE)" },
  { id: 7, code: "FHSSC", name: "Humanities, Social Sciences, & Communication (FHSSC)" },
  { id: 8, code: "GS", name: "Graduate School (GS)" },
];

const programsList = [
  { id: 101, code: "BSCE", facultyId: 1, name: "Civil Engineering" },
  { id: 102, code: "BSEE", facultyId: 1, name: "Electrical Engineering" },
  { id: 103, code: "BSIT", facultyId: 1, name: "Information Technology" },
  { id: 104, code: "BSCS", facultyId: 1, name: "Computer Science" },
  { id: 105, code: "BSIS", facultyId: 1, name: "Information Systems" },
  { id: 106, code: "BSIndTech", facultyId: 1, name: "Industrial Technology" },
  { id: 201, code: "BSA", facultyId: 2, name: "Agriculture" },
  { id: 202, code: "BSES", facultyId: 2, name: "Environmental Science" },
  { id: 203, code: "BSF", facultyId: 2, name: "Forestry" },
  { id: 204, code: "BSFish", facultyId: 2, name: "Fisheries" },
  { id: 205, code: "BSMB", facultyId: 2, name: "Marine Biology" },
  { id: 206, code: "BSAgro", facultyId: 2, name: "Agroforestry" },
  { id: 207, code: "BSBio", facultyId: 2, name: "Biology" },
  { id: 208, code: "BSMath", facultyId: 2, name: "Mathematics" },
  { id: 301, code: "BEEd", facultyId: 3, name: "Elementary Education" },
  { id: 302, code: "BCAEd", facultyId: 3, name: "Culture and Arts Education" },
  { id: 303, code: "BPEd", facultyId: 3, name: "Physical Education" },
  { id: 304, code: "BSNEd", facultyId: 3, name: "Special Needs Education" },
  { id: 305, code: "BTVTEd", facultyId: 3, name: "Tech-Voc Teacher Education" },
  { id: 306, code: "BSEd", facultyId: 3, name: "Secondary Education" },
  { id: 307, code: "BTLEd", facultyId: 3, name: "Tech & Livelihood Education" },
  { id: 401, code: "BSBA", facultyId: 4, name: "Business Administration" },
  { id: 402, code: "BPA", facultyId: 4, name: "Public Administration" },
  { id: 403, code: "BSEntrep", facultyId: 4, name: "Entrepreneurship" },
  { id: 404, code: "BSHM", facultyId: 4, name: "Hospitality Management" },
  { id: 405, code: "BSTM", facultyId: 4, name: "Tourism Management" },
  { id: 406, code: "BSAM", facultyId: 4, name: "Agribusiness Management" },
  { id: 501, code: "BSN", facultyId: 5, name: "Nursing" },
  { id: 601, code: "BSCrim", facultyId: 6, name: "Criminology" },
  { id: 701, code: "BAComm", facultyId: 7, name: "Arts in Communication" },
  { id: 702, code: "BASocSci", facultyId: 7, name: "Arts in Sociology" },
  { id: 901, code: "TVET", facultyId: 8, name: "Tech-Vocational Certificate" },
  { id: 902, code: "FUC", facultyId: 8, name: "Foundational Undergraduate" },
];

const programIdToFacultyIdMap: Record<number, number> = {
  101: 1, 102: 1, 103: 1, 104: 1, 105: 1, 106: 1,
  201: 2, 202: 2, 203: 2, 204: 2, 205: 2, 206: 2, 207: 2, 208: 2,
  301: 3, 302: 3, 303: 3, 304: 3, 305: 3, 306: 3, 307: 3,
  401: 4, 402: 4, 403: 4, 404: 4, 405: 4, 406: 4,
  501: 5,
  601: 6,
  701: 7, 702: 7,
  901: 8, 902: 8
};

const programIdToCodeMap: Record<number, string> = {
  101: "BSCE", 102: "BSEE", 103: "BSIT", 104: "BSCS", 105: "BSIS", 106: "BSIndTech",
  201: "BSA", 202: "BSES", 203: "BSF", 204: "BSFish", 205: "BSMB", 206: "BSAgro", 207: "BSBio", 208: "BSMath",
  301: "BEEd", 302: "BCAEd", 303: "BPEd", 304: "BSNEd", 305: "BTVTEd", 306: "BSEd", 307: "BTLEd",
  401: "BSBA", 402: "BPA", 403: "BSEntrep", 404: "BSHM", 405: "BSTM", 406: "BSAM",
  501: "BSN",
  601: "BSCrim",
  701: "BAComm", 702: "BASocSci",
  901: "TVET", 902: "FUC"
};

export default function RealTimeAnalytics({
  timeRange,
  setTimeRange,
  triggerNotification,
}: RealTimeAnalyticsProps) {
  // DB query states
  const [dbData, setDbData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Multi-tier filtering configurations
  const [selectedCampus, setSelectedCampus] = useState<string>("all");
  const [selectedFaculty, setSelectedFaculty] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");

  // Fetch solicitation registrations from Supabase
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("solicitation_registrations")
          .select("*")
          .order("date_returned", { ascending: true });

        if (error) {
          console.error("Failed to load analytics data:", error);
          triggerNotification("Failed to retrieve real-time analytics from database.", "info");
        } else if (data) {
          setDbData(data);
        }
      } catch (err) {
        console.error("Analytics fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalyticsData();
  }, []);

  // Filter programs selection box based on active faculty choice
  const filteredProgramSelections = selectedFaculty === "all"
    ? programsList
    : programsList.filter((p) => String(p.facultyId) === selectedFaculty);

  // Auto reset program filter selection if it is no longer valid under new faculty
  useEffect(() => {
    if (selectedProgram !== "all") {
      const match = filteredProgramSelections.find((p) => String(p.id) === selectedProgram);
      if (!match) {
        setSelectedProgram("all");
      }
    }
  }, [selectedFaculty, filteredProgramSelections, selectedProgram]);

  // Apply filters on the raw database rows in memory
  const filteredData = dbData.filter((item) => {
    // 1. Campus Filter
    if (selectedCampus !== "all" && String(item.campus_id) !== selectedCampus) {
      return false;
    }

    const programId = item.program_id;
    const facultyId = programIdToFacultyIdMap[programId];

    // 2. Faculty Filter
    if (selectedFaculty !== "all" && String(facultyId) !== selectedFaculty) {
      return false;
    }

    // 3. Program Filter
    if (selectedProgram !== "all" && String(programId) !== selectedProgram) {
      return false;
    }

    return true;
  });

  // Analytics Computation 1: Group booklet returns by Day (date_returned)
  const recordsByDayMap: Record<string, number> = {};
  filteredData.forEach((item) => {
    const day = item.date_returned;
    if (day) {
      recordsByDayMap[day] = (recordsByDayMap[day] || 0) + 1;
    }
  });

  const sortedDays = Object.keys(recordsByDayMap).sort();
  const dailyCounts = sortedDays.map((day) => ({
    day,
    count: recordsByDayMap[day],
  }));

  // Analytics Computation 2: Group total revenue (amount) by degree Program
  const amountByProgramMap: Record<string, number> = {};
  filteredData.forEach((item) => {
    const code = programIdToCodeMap[item.program_id] || "BSIT";
    const amt = Number(item.amount || 0);
    amountByProgramMap[code] = (amountByProgramMap[code] || 0) + amt;
  });

  const programAmounts = Object.keys(amountByProgramMap)
    .map((code) => ({
      code,
      amount: amountByProgramMap[code],
    }))
    .sort((a, b) => b.amount - a.amount); // Show highest funds first

  // Summary widgets metrics
  const totalBookletsCount = filteredData.length;
  const totalRevenueAmount = filteredData.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  // Compute most active campus
  const campusCounts: Record<number, number> = {};
  filteredData.forEach((item) => {
    if (item.campus_id) {
      campusCounts[item.campus_id] = (campusCounts[item.campus_id] || 0) + 1;
    }
  });
  const topCampusId = Object.keys(campusCounts).sort((a, b) => campusCounts[Number(b)] - campusCounts[Number(a)])[0];
  const topCampusName = topCampusId ? (campusesList.find((c) => c.id === Number(topCampusId))?.name || "Main Campus") : "N/A";

  // Compute leading program
  const programCounts: Record<number, number> = {};
  filteredData.forEach((item) => {
    if (item.program_id) {
      programCounts[item.program_id] = (programCounts[item.program_id] || 0) + 1;
    }
  });
  const topProgramId = Object.keys(programCounts).sort((a, b) => programCounts[Number(b)] - programCounts[Number(a)])[0];
  const topProgramCode = topProgramId ? (programIdToCodeMap[Number(topProgramId)] || "N/A") : "N/A";

  // Dynamic SVG drawing logic for Line/Area chart
  const maxCount = dailyCounts.length > 0 ? Math.max(...dailyCounts.map((d) => d.count)) : 0;
  
  const getDailyChartPaths = () => {
    if (dailyCounts.length === 0) return { path: "", line: "", points: [] };
    
    const points: { x: number; y: number }[] = [];
    const width = 600;
    const height = 120;
    const paddingX = 40;
    const paddingY = 20;
    
    dailyCounts.forEach((d, i) => {
      const x = dailyCounts.length > 1
        ? paddingX + (i / (dailyCounts.length - 1)) * (width - 2 * paddingX)
        : width / 2;
      
      const y = maxCount > 0
        ? height - paddingY - (d.count / maxCount) * (height - 2 * paddingY)
        : height - paddingY;
        
      points.push({ x, y });
    });
    
    let linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      linePath += ` L ${points[i].x} ${points[i].y}`;
    }
    
    const bottomY = height - 10;
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${bottomY} L ${points[0].x} ${bottomY} Z`;
    
    return { path: areaPath, line: linePath, points };
  };

  const { path: areaPath, line: linePath, points: chartPoints } = getDailyChartPaths();
  const maxProgramAmount = programAmounts.length > 0 ? Math.max(...programAmounts.map((p) => p.amount)) : 0;

  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Premium Multi-Tier Filters Control Board - Redesigned Clean Board */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-md border border-white/40">
        <div className="mb-6">
          <h3 className="text-sm font-extrabold text-brand-purple uppercase tracking-wider">Operational Database Query Filters</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Refine real-time registration logs by campus, college faculties, and degree catalogs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Campus Selector */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5" htmlFor="filterCampus">
              <svg className="h-3.5 w-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Select Campus
            </label>
            <select
              id="filterCampus"
              value={selectedCampus}
              onChange={(e) => {
                setSelectedCampus(e.target.value);
                triggerNotification(`Filtered by campus: ${e.target.value === "all" ? "All" : campusesList.find(c => String(c.id) === e.target.value)?.name}`);
              }}
              className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 rounded-2xl text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none transition-all duration-300 shadow-inner"
            >
              <option value="all">All Campuses</option>
              {campusesList.map((campus) => (
                <option key={campus.id} value={campus.id}>
                  {campus.name}
                </option>
              ))}
            </select>
          </div>

          {/* Faculty Selector */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5" htmlFor="filterFaculty">
              <svg className="h-3.5 w-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              Select College Faculty
            </label>
            <select
              id="filterFaculty"
              value={selectedFaculty}
              onChange={(e) => {
                setSelectedFaculty(e.target.value);
                triggerNotification(`Filtered by Faculty department.`);
              }}
              className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 rounded-2xl text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none transition-all duration-300 shadow-inner"
            >
              <option value="all">All Faculties</option>
              {facultiesList.map((fac) => (
                <option key={fac.id} value={fac.id}>
                  {fac.code} - {fac.name.split(" (")[0]}
                </option>
              ))}
            </select>
          </div>

          {/* Program Selector */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5" htmlFor="filterProgram">
              <svg className="h-3.5 w-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Select Degree Program
            </label>
            <select
              id="filterProgram"
              value={selectedProgram}
              onChange={(e) => {
                setSelectedProgram(e.target.value);
                triggerNotification(`Filtered by program.`);
              }}
              className="block w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 rounded-2xl text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none transition-all duration-300 shadow-inner"
            >
              <option value="all">All Programs</option>
              {filteredProgramSelections.map((prog) => (
                <option key={prog.id} value={prog.id}>
                  {prog.code} - {prog.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="glass-panel p-20 rounded-3xl flex flex-col items-center justify-center text-center shadow-sm select-none gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-purple border-t-transparent"></div>
          <span className="text-xs font-semibold text-slate-500 animate-pulse">Calculating real-time analytics...</span>
        </div>
      ) : (
        <>
          {/* Four columns metrics cards summary - Premium Redesigned visual indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
            
            {/* Metric 1 - Total Booklets */}
            <div className="glass-panel relative p-6 rounded-3xl shadow-md hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5 transition-all border border-slate-100 flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-blue/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-blue/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Booklets</h4>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">{totalBookletsCount} <span className="text-xs font-bold text-slate-400">units</span></h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue border border-brand-blue/20 shadow-inner shrink-0">
                  <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div className="text-[10px] text-brand-blue font-extrabold mt-4 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue"></span>
                Matching active query metrics
              </div>
            </div>

            {/* Metric 2 - Total Funds */}
            <div className="glass-panel relative p-6 rounded-3xl shadow-md hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5 transition-all border border-slate-100 flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-green/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-green/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Collected</h4>
                  <h3 className="text-2xl font-black text-brand-green tracking-tight">₱{totalRevenueAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green border border-brand-green/20 shadow-inner shrink-0">
                  <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-[10px] text-brand-green font-extrabold mt-4 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-green"></span>
                Paid returns synchronized live
              </div>
            </div>

            {/* Metric 3 - Leading Program */}
            <div className="glass-panel relative p-6 rounded-3xl shadow-md hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5 transition-all border border-slate-100 flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-purple/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-purple/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Return Program</h4>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">{topProgramCode}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-purple/10 text-brand-purple border border-brand-purple/20 shadow-inner shrink-0">
                  <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
              </div>
              <div className="text-[10px] text-brand-purple font-extrabold mt-4 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-purple"></span>
                Highest booklet returns volume
              </div>
            </div>

            {/* Metric 4 - Active Campus */}
            <div className="glass-panel relative p-6 rounded-3xl shadow-md hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5 transition-all border border-slate-100 flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-yellow/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-yellow/10 transition-colors"></div>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Active Campus</h4>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight truncate max-w-[130px]" title={topCampusName}>{topCampusName.split(" ")[0]}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/20 shadow-inner shrink-0">
                  <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-[10px] text-amber-600 font-extrabold mt-4 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow"></span>
                Most booklet returns registered
              </div>
            </div>

          </div>

          {/* Visual Data charts dashboard layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chart 1: SVG Daily Booklet Returns Trend - Line Chart */}
            <div className="glass-panel lg:col-span-2 rounded-3xl p-6 md:p-8 flex flex-col shadow-md border border-white/40">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight">Record Booklet Count In Each Day</h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Booklet returned counts compiled chronologically from database.</p>
                </div>
                <div className="px-3 py-1 bg-brand-blue/10 border border-brand-blue/20 rounded-full text-[10px] font-bold text-brand-blue">
                  Live Sync
                </div>
              </div>

              {dailyCounts.length > 0 ? (
                <div className="relative w-full h-80 rounded-2xl bg-brand-blue/5 border border-brand-blue/10 overflow-hidden flex items-end p-2 select-none">
                  {/* Grid Lines background */}
                  <div className="absolute inset-0 flex flex-col justify-between py-6 px-4 text-[9px] font-bold text-brand-blue/40 pointer-events-none">
                    <div className="border-b border-brand-blue/10 w-full pb-1">{maxCount} returns</div>
                    <div className="border-b border-brand-blue/10 w-full pb-1">{Math.round(maxCount * 0.75)} returns</div>
                    <div className="border-b border-brand-blue/10 w-full pb-1">{Math.round(maxCount * 0.5)} returns</div>
                    <div className="border-b border-brand-blue/10 w-full pb-1">{Math.round(maxCount * 0.25)} returns</div>
                    <div className="w-full">0 returns</div>
                  </div>

                  {/* SVG Line Graph */}
                  <svg className="w-full h-4/5 text-brand-blue/10 overflow-visible" viewBox="0 0 600 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="realtimeChartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d94a37" stopOpacity="0.35" />
                        <stop offset="50%" stopColor="#64438a" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#5086c8" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    
                    {/* Shadow filled path */}
                    <path
                      d={areaPath}
                      fill="url(#realtimeChartGradient)"
                      className="transition-all duration-300"
                    />
                    
                    {/* Stroke line path */}
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#5086c8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />

                    {/* Interactive dots overlay */}
                    {chartPoints && chartPoints.map((pt, i) => (
                      <g key={i} className="group/dot cursor-pointer">
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="5"
                          className="fill-white stroke-brand-blue stroke-3 hover:r-6 hover:fill-brand-purple hover:stroke-brand-purple transition-all duration-150 shadow-sm"
                        />
                        
                        {/* Hover Tooltip box */}
                        <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-150 pointer-events-none">
                          <rect
                            x={pt.x - 45}
                            y={pt.y - 36}
                            width="90"
                            height="24"
                            rx="8"
                            className="fill-slate-900/95 shadow-lg"
                          />
                          <text
                            x={pt.x}
                            y={pt.y - 20}
                            textAnchor="middle"
                            className="fill-white text-[9px] font-black tracking-wide"
                          >
                            {dailyCounts[i].day}: {dailyCounts[i].count} booklets
                          </text>
                        </g>
                      </g>
                    ))}
                  </svg>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-brand-blue/5 rounded-2xl border border-dashed border-brand-blue/20">
                  <span className="text-slate-400 text-xs font-semibold">No booklet return dates available in this filter.</span>
                </div>
              )}

              {/* Bottom dates axes */}
              <div className="mt-4 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider px-2">
                <span>Start ({dailyCounts.length > 0 ? dailyCounts[0].day : "N/A"})</span>
                <span>Real-Time Groupings by Return Date</span>
                <span>End ({dailyCounts.length > 0 ? dailyCounts[dailyCounts.length - 1].day : "N/A"})</span>
              </div>
            </div>

            {/* Chart 2: Amount Total by Program - Progress Listings */}
            <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-md border border-white/40">
              <div className="mb-6">
                <h3 className="text-base font-extrabold text-slate-800 tracking-tight">Amount Total By Program</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Accumulated solicitation funding grouped by student degree.</p>
              </div>

              {programAmounts.length > 0 ? (
                <div className="flex-1 overflow-y-auto pr-1 space-y-4 max-h-[300px]">
                  {programAmounts.map((item, idx) => {
                    const pct = maxProgramAmount > 0 ? (item.amount / maxProgramAmount) * 100 : 0;
                    return (
                      <div key={item.code} className="space-y-1.5 animate-fade-in-up">
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <span className="h-5 w-5 rounded-lg bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[9px] font-black flex items-center justify-center select-none shrink-0 shadow-sm">
                              {idx + 1}
                            </span>
                            {item.code}
                          </span>
                          <span className="text-brand-green font-extrabold">₱{item.amount.toFixed(2)}</span>
                        </div>
                        {/* Beautiful slim progress track */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${Math.max(6, pct)}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple transition-all duration-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-brand-blue/5 rounded-2xl border border-dashed border-brand-blue/20">
                  <span className="text-slate-400 text-xs font-semibold">No programs data matches filter criteria.</span>
                </div>
              )}
            </div>

          </div>
        </>
      )}
    </div>
  );
}
