"use client";

import React from "react";

interface LoginProps {
  isLoading: boolean;
  authError: string;
  handleLoginSubmit: (e: React.FormEvent) => void;
  username: string;
  setUsername: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
}

export default function Login({
  isLoading,
  authError,
  handleLoginSubmit,
  username,
  setUsername,
  password,
  setPassword,
}: LoginProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-grid-pattern px-4 py-12">
      {/* Soft Multi-color Logo Brand Blur Blobs */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-brand-purple/15 blur-[120px] pointer-events-none animate-[pulse_8s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-brand-yellow/10 blur-[120px] pointer-events-none animate-[pulse_10s_ease-in-out_infinite_1s]"></div>
      <div className="absolute top-[20%] right-[10%] h-[400px] w-[400px] rounded-full bg-brand-blue/15 blur-[100px] pointer-events-none animate-[pulse_9s_ease-in-out_infinite_2s]"></div>
      <div className="absolute bottom-[20%] left-[15%] h-[350px] w-[350px] rounded-full bg-brand-red/5 blur-[100px] pointer-events-none"></div>

      {/* Outer Login Container */}
      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Custom Brand Logo Image */}
        <div className="mb-8 flex flex-col items-center text-center select-none">
          <img 
            src="/Roberto.png" 
            alt="the catalyst Logo" 
            className="h-32 w-auto mb-2 animate-float drop-shadow-md"
          />
          <p className="mt-1 text-xs font-bold text-brand-purple/70 tracking-widest uppercase">
            Administrative Operation Control
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel-heavy rounded-3xl p-8 shadow-2xl shadow-brand-blue/10 border border-brand-blue/20">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">Operational Sign-In</h2>
            <p className="text-xs text-slate-500 mt-1">Authenticate using your designated secure keys.</p>
          </div>

          {authError && (
            <div className="mb-5 flex items-start gap-3 rounded-xl bg-rose-50 p-4 border border-rose-100/70 text-rose-700 animate-[shake_0.4s_ease-in-out]">
              <svg className="h-5 w-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-xs font-semibold leading-relaxed">
                {authError}
              </div>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="username">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-brand-blue">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  id="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. thecatalyst"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-purple uppercase tracking-wider mb-2" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-brand-blue">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 focus:border-brand-blue focus:bg-white rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full py-3.5 px-4 bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-90 text-white rounded-xl font-semibold text-sm shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/30 active:scale-[0.99] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 overflow-hidden mt-6 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Decrypt & Open Portal</span>
                  <svg className="h-4 w-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Secure Hint Footer */}
        <div className="mt-8 text-center text-xs text-brand-purple/50">
          <span className="font-semibold">Security Note:</span> Built-in gateway tokens are configured.
        </div>
      </div>
    </div>
  );
}
