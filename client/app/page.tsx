"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";

// Import modular subcomponents
import Login from "./components/login/Login";
import Sidebar from "./components/navigation/Sidebar";
import SystemOverview from "./components/dashboard/SystemOverview";
import RealTimeAnalytics from "./components/dashboard/RealTimeAnalytics";
import ActiveOperators from "./components/dashboard/ActiveOperators";
import CoreSettings from "./components/dashboard/CoreSettings";
import AddSolicitation from "./components/solicitation/AddSolicitation";
import ViewSolicitation from "./components/solicitation/ViewSolicitation";
import DummyMaking from "./components/dummymaking/DummyMaking";

// Core System Interfaces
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

interface DummyLayout {
  id: string;
  title: string;
  pages: number;
  creator: string;
  status: "Draft" | "Review" | "Approved";
  lastModified: string;
}

// Map program database IDs back to frontend codes
const reverseProgramMap: Record<number, string> = {
  101: "BSCE", 102: "BSEE", 103: "BSIT", 104: "BSCS", 105: "BSIS", 106: "BSIndTech",
  201: "BSA", 202: "BSES", 203: "BSF", 204: "BSFish", 205: "BSMB", 206: "BSAgro", 207: "BSBio", 208: "BSMath",
  301: "BEEd", 302: "BCAEd", 303: "BPEd", 304: "BSNEd", 305: "BTVTEd", 306: "BSEd", 307: "BTLEd",
  401: "BSBA", 402: "BPA", 403: "BSEntrep", 404: "BSHM", 405: "BSTM", 406: "BSAM",
  501: "BSN", 601: "BSCrim", 701: "BAComm", 702: "BASocSci", 901: "TVET", 902: "FUC"
};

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

export default function Home() {
  // Authentication states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPageMounted, setIsPageMounted] = useState(false);

  // Responsive Navigation states
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Active tab state router
  const [activeTab, setActiveTab] = useState<"overview" | "analytics" | "team" | "settings" | "solicitation_add" | "solicitation_view" | "dummymaking">("solicitation_view");

  // Real-time ticking clock
  const [currentTime, setCurrentTime] = useState<string>("");

  // Dynamic Dashboard logs and operator states
  const [logs, setLogs] = useState<SystemLog[]>([
    { id: "1", time: "09:56:12", type: "info", message: "Catalyst System core initialized successfully." },
    { id: "2", time: "09:56:24", type: "success", message: "Secured database connection established." },
    { id: "3", time: "09:56:45", type: "success", message: "API Routing structure bound to client gateway." },
  ]);
  
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: "1", name: "Rob Prisoris", role: "Catalyst Lead Creator", avatar: "RP", status: "online" },
    { id: "2", name: "Aria Sterling", role: "Lead Systems Architect", avatar: "AS", status: "online" },
    { id: "3", name: "Devin Zhao", role: "Security Administrator", avatar: "DZ", status: "idle" },
  ]);

  // Telemetry analytics range
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d">("7d");
  
  // Custom Toggles Settings
  const [settings, setSettings] = useState({
    realtimeSync: true,
    mfaEnabled: false,
    developerMode: true,
    verboseLogs: false,
  });

  // Telemetry Wizard step
  const [wizardStep, setWizardStep] = useState(3);

  // System Notification Status
  const [notification, setNotification] = useState<{ show: boolean; text: string; type: "success" | "info" }>({
    show: false,
    text: "",
    type: "info",
  });

  // Booklet registrations state (Loaded from Supabase on mount)
  const [registeredBooklets, setRegisteredBooklets] = useState<BookletRegistration[]>([]);

  // Deletion Confirmation Modal states at the root level to prevent layout clipping
  const [deletingRecord, setDeletingRecord] = useState<BookletRegistration | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Edit Modal states at the root level to prevent layout clipping
  const [editingRecord, setEditingRecord] = useState<BookletRegistration | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState<boolean>(false);

  // Field values for editing
  const [editName, setEditName] = useState("");
  const [editStudentId, setEditStudentId] = useState("");
  const [editCampusId, setEditCampusId] = useState<number>(1);
  const [editProgram, setEditProgram] = useState("BSIT");
  const [editStartSerial, setEditStartSerial] = useState("");
  const [editDateReturned, setEditDateReturned] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editError, setEditError] = useState("");

  // Real-time clock interval update
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      let hours = date.getHours();
      const minutes = date.getMinutes();
      const seconds = date.getSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minStr = minutes < 10 ? "0" + minutes : minutes;
      const secStr = seconds < 10 ? "0" + seconds : seconds;
      setCurrentTime(`${hours}:${minStr}:${secStr} ${ampm}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Synchronize form field states when editingRecord triggers
  useEffect(() => {
    if (editingRecord) {
      setEditName(editingRecord.studentName);
      setEditStudentId(editingRecord.studentId);
      setEditCampusId(editingRecord.campusId || 1);
      setEditProgram(editingRecord.program);
      setEditStartSerial(editingRecord.startSerial || editingRecord.serialRange.split(" - ")[0] || "");
      setEditDateReturned(editingRecord.dateReturned);
      setEditAmount(String(editingRecord.amount));
      setEditError("");
    }
  }, [editingRecord]);

  const activeEditCampus = campusesList.find((c) => c.id === editCampusId) || campusesList[0];
  const activeEditPrograms = activeEditCampus.programs;

  // Adjust program selection automatically when editing campus changes
  useEffect(() => {
    if (editingRecord && activeEditPrograms.length > 0) {
      if (!activeEditPrograms.includes(editProgram)) {
        setEditProgram(activeEditPrograms[0]);
      }
    }
  }, [editCampusId]);

  const handleEditStudentIdChange = (val: string) => {
    const clean = val.replace(/[^\d-]/g, "");
    if (clean.length === 4 && !clean.includes("-") && val.length > editStudentId.length) {
      setEditStudentId(clean + "-");
    } else if (clean.length > 9) {
      return;
    } else {
      setEditStudentId(clean);
    }
  };

  const handleEditStartSerialChange = (val: string) => {
    const clean = val.replace(/\D/g, "");
    setEditStartSerial(clean);
  };

  const getEditEndSerial = (start: string) => {
    if (!start || isNaN(Number(start))) return "";
    const startNum = parseInt(start, 10);
    const endNum = startNum + 9;
    return String(endNum).padStart(start.length, "0");
  };

  // Dummy Making compilation configurations
  const [dummyLayouts, setDummyLayouts] = useState<DummyLayout[]>([]);
  const [dummyInitialized, setDummyInitialized] = useState(false);

  // Track page load and verify auth session from local storage
  useEffect(() => {
    setIsPageMounted(true);
    const session = localStorage.getItem("catalyst_session");
    if (session === "active") {
      setIsLoggedIn(true);
    }
  }, []);

  // Fetch solicitation registrations from Supabase database
  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const { data, error } = await supabase
          .from("solicitation_registrations")
          .select("*")
          .order("id", { ascending: false });

        if (error) {
          console.error("Supabase load error:", error.message);
          return;
        }

        if (data) {
          const mapped = data.map((row: any) => ({
            id: String(row.id),
            program: row.program || reverseProgramMap[row.program_id] || "BSIT",
            studentName: row.student_name,
            studentId: row.student_id,
            serialRange: row.serial_range || `${row.start_serial} - ${row.end_serial}`,
            dateReturned: row.date_returned,
            amount: Number(row.amount || 0),
            campusId: row.campus_id,
            startSerial: row.start_serial,
          }));
          setRegisteredBooklets(mapped);
        }
      } catch (err) {
        console.error("Failed to load booklets from Supabase database:", err);
      }
    };

    if (isLoggedIn) {
      loadRegistrations();
    }
  }, [isLoggedIn]);

  // Periodic Log addition to simulate real-time metrics
  useEffect(() => {
    if (!isLoggedIn || !settings.realtimeSync) return;

    const messages = [
      "Health monitor completed successfully.",
      "Synchronized system timezone context.",
      "Clearing transient application cache buffers.",
      "System load factor nominal: 0.12 CPU load.",
      "Optimized search index layout matrix.",
      "Garbage collection executed in 12.4ms.",
    ];

    const types: ("info" | "success" | "warning")[] = ["info", "success", "warning"];

    const interval = setInterval(() => {
      const date = new Date();
      const timeStr = date.toTimeString().split(" ")[0];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];

      setLogs((prev) => [
        {
          id: Date.now().toString(),
          time: timeStr,
          type: randomType,
          message: randomMsg,
        },
        ...prev.slice(0, 14), // Keep last 15 logs
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, [isLoggedIn, settings.realtimeSync]);

  // Alert/Notification triggers
  const triggerNotification = (text: string, type: "success" | "info" = "success") => {
    setNotification({ show: true, text, type });
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 4500);
  };

  const handleConfirmDelete = async (id: string, range: string) => {
    try {
      setIsDeleting(true);
      const { error } = await supabase
        .from("solicitation_registrations")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Supabase delete error:", error.message);
        triggerNotification(`Failed to remove booklet: ${error.message}`, "info");
        setIsDeleting(false);
        setDeletingRecord(null);
        return;
      }

      setRegisteredBooklets((prev) => prev.filter((b) => b.id !== id));
      triggerNotification(`Removed booklet range ${range} from Supabase.`);
    } catch (err) {
      console.error("Failed to delete record:", err);
      triggerNotification("Failed to delete. Network database sync error.", "info");
    } finally {
      setIsDeleting(false);
      setDeletingRecord(null);
    }
  };

  const handleConfirmEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecord) return;
    setEditError("");

    if (!editName.trim() || !editStudentId.trim() || !editStartSerial.trim() || !editDateReturned.trim() || editAmount.trim() === "") {
      setEditError("Please populate all required fields.");
      return;
    }

    const studentIdRegex = /^\d{4}-\d{4}$/;
    if (!studentIdRegex.test(editStudentId.trim())) {
      setEditError("Student ID must follow the format 0000-0000.");
      return;
    }

    setIsSavingEdit(true);

    const endSerial = String(parseInt(editStartSerial.replace(/\D/g, ""), 10) + 9).padStart(editStartSerial.length, "0");
    const range = `${editStartSerial} - ${endSerial}`;
    const programId = programIdMap[editProgram] || 103;
    const amountVal = parseFloat(editAmount) || 0;

    try {
      const { error } = await supabase
        .from("solicitation_registrations")
        .update({
          student_name: editName.trim(),
          student_id: editStudentId.trim(),
          campus_id: editCampusId,
          program_id: programId,
          start_serial: editStartSerial,
          end_serial: endSerial,
          date_returned: editDateReturned,
          amount: amountVal,
        })
        .eq("id", editingRecord.id);

      if (error) {
        console.error("Supabase edit error details:", error);
        setEditError(`Database Error: ${error.message}`);
        setIsSavingEdit(false);
        return;
      }

      // Update local state
      setRegisteredBooklets((prev) =>
        prev.map((b) =>
          b.id === editingRecord.id
            ? {
                ...b,
                studentName: editName.trim(),
                studentId: editStudentId.trim(),
                campusId: editCampusId,
                program: editProgram,
                startSerial: editStartSerial,
                serialRange: range,
                dateReturned: editDateReturned,
                amount: amountVal,
              }
            : b
        )
      );

      triggerNotification(`Updated booklet registration for ${editName.trim()} successfully.`);
      setEditingRecord(null);
    } catch (err: any) {
      console.error("Failed to edit record:", err);
      setEditError("Network sync failure. Could not connect to Supabase.");
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Credentials check auth handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsLoading(true);

    setTimeout(() => {
      if (username === "thecatalyst" && password === "@thecatalyst2026") {
        setIsLoggedIn(true);
        localStorage.setItem("catalyst_session", "active");
        triggerNotification("Welcome to the CATALYST Portal", "success");
      } else {
        setAuthError("Invalid username or password configuration. Please retry.");
      }
      setIsLoading(false);
    }, 800);
  };

  // Sign out handler
  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoggedIn(false);
      localStorage.removeItem("catalyst_session");
      setUsername("");
      setPassword("");
      setAuthError("");
      setIsLoading(false);
    }, 500);
  };

  // Operator addition mockup
  const addMockTeamMember = () => {
    const names = ["Evelyn Cross", "Jordan Vance", "Marcus Reed", "Elena Thorne", "Zac Kincaid"];
    const roles = ["UX Research Specialist", "Lead Data Analyst", "Site Reliability Engineer", "Platform Engineer", "Product Strategist"];
    const initials = ["EC", "JV", "MR", "ET", "ZK"];
    
    const index = Math.floor(Math.random() * names.length);
    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: names[index],
      role: roles[index],
      avatar: initials[index],
      status: Math.random() > 0.5 ? "online" : "idle",
    };

    setTeamMembers((prev) => [...prev, newMember]);
    triggerNotification(`Added new administrator: ${names[index]}`);
  };

  // SVG dynamic paths mapping
  const getChartPath = () => {
    if (timeRange === "24h") {
      return "M 0 100 C 40 85, 80 90, 120 70 C 160 50, 200 65, 240 40 C 280 15, 320 20, 360 25 C 400 30, 440 10, 480 8 C 520 6, 560 30, 600 5 L 600 120 L 0 120 Z";
    }
    if (timeRange === "30d") {
      return "M 0 100 C 40 95, 80 80, 120 82 C 160 85, 200 60, 240 55 C 280 50, 320 40, 360 35 C 400 30, 440 28, 480 20 C 520 12, 560 15, 600 10 L 600 120 L 0 120 Z";
    }
    return "M 0 90 C 40 80, 80 50, 120 65 C 160 80, 200 40, 240 30 C 280 20, 320 45, 360 38 C 400 30, 440 12, 480 10 C 520 8, 560 25, 600 15 L 600 120 L 0 120 Z";
  };

  const getChartLine = () => {
    if (timeRange === "24h") {
      return "M 0 100 C 40 85, 80 90, 120 70 C 160 50, 200 65, 240 40 C 280 15, 320 20, 360 25 C 400 30, 440 10, 480 8 C 520 6, 560 30, 600 5";
    }
    if (timeRange === "30d") {
      return "M 0 100 C 40 95, 80 80, 120 82 C 160 85, 200 60, 240 55 C 280 50, 320 40, 360 35 C 400 30, 440 28, 480 20 C 520 12, 560 15, 600 10";
    }
    return "M 0 90 C 40 80, 80 50, 120 65 C 160 80, 200 40, 240 30 C 280 20, 320 45, 360 38 C 400 30, 440 12, 480 10 C 520 8, 560 25, 600 15";
  };

  // Client hydration check
  if (!isPageMounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fbfbfe]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-blue border-t-transparent"></div>
          <span className="text-sm font-medium text-brand-blue/80 animate-pulse tracking-wide">Loading Catalyst Core...</span>
        </div>
      </div>
    );
  }

  // Auth gate layout
  if (!isLoggedIn) {
    return (
      <Login
        isLoading={isLoading}
        authError={authError}
        handleLoginSubmit={handleLoginSubmit}
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
      />
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-grid-pattern bg-[#faf9fe]">
      {/* Background soft color brand blobs */}
      <div className="absolute top-0 right-[15%] h-[600px] w-[600px] rounded-full bg-brand-blue/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] h-[400px] w-[400px] rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none"></div>

      {/* Floating System Notifications banner */}
      {notification.show && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 glass-panel-heavy rounded-2xl px-5 py-4 border-l-4 border-l-brand-blue shadow-xl shadow-brand-blue/10 animate-[fade-in-up_0.3s_ease] max-w-sm">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">System Notification</h4>
            <p className="text-xs text-slate-600 mt-0.5">{notification.text}</p>
          </div>
        </div>
      )}

      {/* Mobile Sidebar overlay backdrop drawer close listener */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sleek navigation drawer */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleLogout={handleLogout}
        teamMembers={teamMembers}
        sidebarOpen={sidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />

      {/* Dashboard container workspace */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar header */}
        <header className="sticky top-0 h-20 bg-white/80 border-b border-slate-100 flex items-center justify-between px-6 md:px-10 z-30 backdrop-blur-md">
          {/* Left panel hamburger & breadcrumbs */}
          <div className="flex items-center gap-3.5">
            {/* Hamburger Button for Sidebar Toggle */}
            <button
              onClick={() => {
                if (window.innerWidth >= 768) {
                  setSidebarOpen(!sidebarOpen);
                } else {
                  setMobileSidebarOpen(!mobileSidebarOpen);
                }
              }}
              className="h-10 w-10 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title={sidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
            >
              <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
            
            <div className="h-6 w-px bg-slate-200/80 mx-1"></div>

            <div>
              <span className="hidden md:inline text-xs font-semibold text-slate-400 capitalize">
                Operational Spaces / {activeTab === "solicitation_add" ? "solicitation / add" : activeTab === "solicitation_view" ? "solicitation / view" : activeTab}
              </span>
              <h2 className="text-sm md:text-base font-bold text-slate-800 md:mt-0.5 capitalize flex items-center gap-2">
                {activeTab === "overview" && "System Overview"}
                {activeTab === "analytics" && "Real-time Analytics"}
                {activeTab === "team" && "Active Operators"}
                {activeTab === "settings" && "Core Settings"}
                {activeTab === "solicitation_add" && "Add Record"}
                {activeTab === "solicitation_view" && "View Records"}
                {activeTab === "dummymaking" && "Dummy Making"}
                <span className="inline-flex h-2 w-2 rounded-full bg-brand-green animate-pulse" title="System Live"></span>
              </h2>
            </div>
          </div>

          {/* Right action modules */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Catalyst timezone standard */}
            <div className="hidden lg:flex items-center gap-2 bg-brand-blue/5 border border-brand-blue/10 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-blue">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Catalyst Standard Time: {currentTime || "Loading Time..."}</span>
            </div>

            {/* Notification alert sync triggers */}
            <button
              onClick={() => triggerNotification("Workspace sync status normal.")}
              className="relative h-10 w-10 rounded-xl hover:bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-brand-purple ring-2 ring-white"></span>
            </button>

            {/* Mobile session logout trigger */}
            <button
              onClick={handleLogout}
              className="md:hidden h-10 w-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 transition-colors"
              title="Log Out Session"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </header>

        {/* Scroll body conditional navigation components */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          
          {activeTab === "overview" && (
            <SystemOverview
              teamMembers={teamMembers}
              wizardStep={wizardStep}
              setWizardStep={setWizardStep}
              logs={logs}
              setLogs={setLogs}
              settings={settings}
              setActiveTab={setActiveTab}
              triggerNotification={triggerNotification}
            />
          )}

          {activeTab === "analytics" && (
            <RealTimeAnalytics
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              getChartPath={getChartPath}
              getChartLine={getChartLine}
              triggerNotification={triggerNotification}
            />
          )}

          {activeTab === "team" && (
            <ActiveOperators
              teamMembers={teamMembers}
              addMockTeamMember={addMockTeamMember}
              setTeamMembers={setTeamMembers}
              triggerNotification={triggerNotification}
            />
          )}

          {activeTab === "settings" && (
            <CoreSettings
              settings={settings}
              setSettings={setSettings}
              triggerNotification={triggerNotification}
            />
          )}

          {activeTab === "solicitation_add" && (
            <AddSolicitation
              setRegisteredBooklets={setRegisteredBooklets}
              triggerNotification={triggerNotification}
            />
          )}

          {activeTab === "solicitation_view" && (
            <ViewSolicitation
              registeredBooklets={registeredBooklets}
              setRegisteredBooklets={setRegisteredBooklets}
              triggerNotification={triggerNotification}
              setDeletingRecord={setDeletingRecord}
              setEditingRecord={setEditingRecord}
            />
          )}

          {activeTab === "dummymaking" && (
            <DummyMaking
              dummyLayouts={dummyLayouts}
              setDummyLayouts={setDummyLayouts}
              dummyInitialized={dummyInitialized}
              setDummyInitialized={setDummyInitialized}
              triggerNotification={triggerNotification}
            />
          )}

        </div>
      </main>

      {/* Premium Delete Confirmation Modal Backdrop - Root level to bypass transform clipping */}
      {deletingRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto animate-[fade-in_0.2s_ease-out]">
          {/* Compact Modal Container - Overflow-hidden, fits short viewport sizes */}
          <div className="relative w-full max-w-sm bg-white rounded-3xl p-5 md:p-6 border border-slate-100 shadow-2xl my-auto animate-[fade-in-up_0.25s_cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden">
            
            {/* Header Layout */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-brand-red border border-rose-100 shadow-inner">
                <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-sm font-extrabold text-slate-800 tracking-tight font-sans">
                Confirm Deletion Request
              </h3>
            </div>

            {/* Content text */}
            <div className="mt-3.5 space-y-3">
              <p className="text-[11px] font-medium text-slate-500 leading-normal font-sans">
                You are about to permanently delete the registered booklet details returned by:
              </p>

              {/* Record Metadata summary panel */}
              <div className="bg-slate-50/80 border border-slate-100 p-3.5 rounded-2xl text-[11px] space-y-2 font-sans">
                <div className="flex justify-between items-center text-slate-800">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider">Student Name:</span>
                  <span className="font-extrabold text-slate-700 truncate max-w-[170px]">{deletingRecord.studentName}</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 text-slate-800">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider">Student ID:</span>
                  <span className="font-mono text-slate-600 font-bold">{deletingRecord.studentId}</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 text-slate-800">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider">Serial Range:</span>
                  <span className="text-brand-purple font-extrabold tracking-wide">{deletingRecord.serialRange}</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 text-slate-800">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider">Amount Paid:</span>
                  <span className="text-brand-green font-black text-xs">₱{Number(deletingRecord.amount || 0).toFixed(2)}</span>
                </div>
              </div>

              {/* Critical warnings notice alert */}
              <div className="bg-rose-50/50 border border-rose-100/60 p-2.5 rounded-xl text-center">
                <p className="text-[9px] font-extrabold text-brand-red uppercase tracking-wider select-none leading-none font-sans">
                  ⚠️ Action is permanent & cannot be undone.
                </p>
              </div>
            </div>

            {/* Modal Buttons Footer */}
            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={() => setDeletingRecord(null)}
                disabled={isDeleting}
                className="flex-1 py-2.5 px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs transition-colors cursor-pointer select-none disabled:opacity-40 disabled:pointer-events-none"
              >
                Cancel
              </button>
              <button
                onClick={() => handleConfirmDelete(deletingRecord.id, deletingRecord.serialRange)}
                disabled={isDeleting}
                className="flex-1 py-2.5 px-3 bg-brand-red hover:opacity-90 text-white rounded-xl font-bold text-xs shadow-md shadow-brand-red/10 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 select-none disabled:opacity-40 disabled:pointer-events-none"
              >
                {isDeleting ? (
                  <>
                    <div className="h-3.5 w-3.5 animate-spin rounded-full border border-white border-t-transparent"></div>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Yes, Delete</span>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Premium Edit Booklet Record Modal Backdrop - Root level to bypass transform clipping */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto animate-[fade-in_0.2s_ease-out]">
          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-2xl my-auto animate-[fade-in-up_0.25s_cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden">
            
            {/* Header Layout */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue border border-brand-blue/20 shadow-inner">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-800 tracking-tight font-sans">
                  Edit Booklet Record
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-sans">Modify student solicitation and serial assignment information.</p>
              </div>
            </div>

            {/* Error Message banner */}
            {editError && (
              <div className="mt-4 flex items-start gap-3 rounded-xl bg-rose-50 p-3 border border-rose-100/70 text-rose-700 animate-[shake_0.4s_ease-in-out]">
                <svg className="h-4.5 w-4.5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="text-[11px] font-semibold leading-normal font-sans">
                  {editError}
                </div>
              </div>
            )}

            {/* Form Fields container */}
            <form onSubmit={handleConfirmEdit} className="mt-4 space-y-4">
              
              {/* Student Name Input */}
              <div>
                <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editName">
                  Student Name <span className="text-brand-red">*</span>
                </label>
                <input
                  id="editName"
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Last Name, First Name M.I."
                  className="block w-full px-3.5 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-xs text-slate-800 focus:outline-none transition-all duration-200 font-semibold shadow-inner font-sans"
                />
              </div>

              {/* Grid 1: Student ID & Date Returned */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editStudentId">
                    Student ID (Format: 0000-0000) <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="editStudentId"
                    type="text"
                    required
                    placeholder="0000-0000"
                    value={editStudentId}
                    onChange={(e) => handleEditStudentIdChange(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-xs text-slate-800 focus:outline-none font-semibold tracking-wider transition-all duration-200 shadow-inner font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editDateReturned">
                    Date Returned <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="editDateReturned"
                    type="date"
                    required
                    value={editDateReturned}
                    onChange={(e) => setEditDateReturned(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-xs text-slate-800 focus:outline-none cursor-pointer font-semibold transition-all duration-200 shadow-inner font-sans"
                  />
                </div>
              </div>

              {/* Grid 2: Campus & Program Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-brand-blue/5 p-3.5 rounded-2xl border border-brand-blue/10">
                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editCampus">
                    Campus <span className="text-brand-red">*</span>
                  </label>
                  <select
                    id="editCampus"
                    required
                    value={editCampusId}
                    onChange={(e) => setEditCampusId(Number(e.target.value))}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none transition-all duration-200 cursor-pointer font-semibold font-sans"
                  >
                    {campusesList.map((campus) => (
                      <option key={campus.id} value={campus.id}>
                        {campus.name} {campus.isExtension ? "(Extension)" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editProgram">
                    Degree Program <span className="text-brand-red">*</span>
                  </label>
                  <select
                    id="editProgram"
                    required
                    value={editProgram}
                    onChange={(e) => setEditProgram(e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 focus:border-brand-blue rounded-xl text-xs text-slate-800 focus:outline-none transition-all duration-200 cursor-pointer font-semibold font-sans"
                  >
                    {activeEditPrograms.map((progCode) => (
                      <option key={progCode} value={progCode}>
                        {programDescriptions[progCode] || progCode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid 3: Start Serial & Calculated End Serial & Amount */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editStartSerial">
                    Start Serial <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="editStartSerial"
                    type="text"
                    required
                    value={editStartSerial}
                    onChange={(e) => handleEditStartSerialChange(e.target.value)}
                    placeholder="000001"
                    className="block w-full px-3.5 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-xs text-slate-800 focus:outline-none font-semibold transition-all duration-200 shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans">
                    End Serial (10p)
                  </label>
                  <div className="block w-full px-3.5 py-2.5 bg-brand-blue/5 border border-brand-blue/15 text-brand-blue rounded-xl text-xs font-bold select-none text-center font-sans">
                    {getEditEndSerial(editStartSerial) ? getEditEndSerial(editStartSerial) : "Awaiting..."}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple uppercase tracking-wider mb-1.5 font-sans" htmlFor="editAmount">
                    Amount Paid (₱) <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="editAmount"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    placeholder="0.00"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="block w-full px-3.5 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-xs text-slate-800 focus:outline-none font-bold transition-all duration-200 shadow-inner font-sans"
                  />
                </div>
              </div>

              {/* Modal Buttons Footer */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingRecord(null)}
                  disabled={isSavingEdit}
                  className="flex-1 py-2.5 px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs transition-colors cursor-pointer select-none disabled:opacity-40 disabled:pointer-events-none font-sans"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-95 text-white rounded-xl font-bold text-xs shadow-md shadow-brand-blue/10 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 select-none disabled:opacity-40 disabled:pointer-events-none font-sans"
                >
                  {isSavingEdit ? (
                    <>
                      <div className="h-3.5 w-3.5 animate-spin rounded-full border border-white border-t-transparent"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
