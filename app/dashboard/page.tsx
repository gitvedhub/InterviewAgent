"use client";

import { useEffect, useState } from "react";
import { X, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // get user from localStorage (saved during login)
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // check if this is first login
    const hasSeenWelcome = localStorage.getItem("hasSeenWelcome");
    if (!hasSeenWelcome) {
      setShowWelcome(true);
      localStorage.setItem("hasSeenWelcome", "true");
    }
  }, []);

  return (
    <div className="min-h-screen bg-blue-50 relative overflow-hidden">
      {/* -------- NAVBAR -------- */}
      <nav className="bg-white shadow-sm border-b border-blue-100 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          {/* 🧭 Back to Home Button */}
          <button
            onClick={() => (window.location.href = "/")}
            className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium transition"
          >
            <ArrowLeft size={18} /> Back to Home
          </button>

          <h1 className="text-2xl font-bold text-blue-900 ml-6">
            Interview Prep AI
          </h1>
        </div>

        <div className="flex items-center gap-6 text-sm text-blue-800">
          <button className="hover:text-blue-600 transition">Your XP’s</button>
          <button className="hover:text-blue-600 transition">Ask Agent</button>
          <button className="hover:text-blue-600 transition">Premium</button>
          <button className="hover:text-blue-600 transition">Your Resume</button>

          {user && (
            <div className="flex items-center gap-3 bg-blue-100 px-4 py-2 rounded-full">
              <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-blue-900 font-medium">{user.name}</span>
            </div>
          )}
        </div>
      </nav>

      {/* -------- DASHBOARD CONTENT -------- */}
      <main className="p-8">
        <h2 className="text-xl font-semibold text-blue-950 mb-6">
          Your Sessions
        </h2>
        <p className="text-blue-800">
          {user
            ? `Welcome back, ${user.name}!`
            : "Loading your profile..."}
        </p>

        {/* Example session area */}
        <div className="mt-8">
          <div className="bg-white border border-blue-100 rounded-xl p-6 shadow-sm">
            <p className="text-gray-600">
              No sessions yet. Click “+ Create Session” to get started.
            </p>
          </div>
        </div>

        <button className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition">
          + Create Session
        </button>
      </main>

      {/* -------- WELCOME POPUP -------- */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 text-center relative border border-blue-100"
            >
              {/* ❌ Close button */}
              <button
                onClick={() => setShowWelcome(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-bold text-blue-950">
                Welcome to <span className="text-blue-600">Interview Prep AI</span> 🎉
              </h2>
              <p className="text-gray-600 mt-3">
                Let’s kickstart your journey by creating your first interview session!
              </p>

              <button
                onClick={() => setShowWelcome(false)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full shadow-md transition"
              >
                + Create Session
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
