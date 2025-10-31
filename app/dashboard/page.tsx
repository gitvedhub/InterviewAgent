"use client";

import { useEffect, useState } from "react";
import {
  X,
  ArrowLeft,
  Star,
  MessageCircle,
  Crown,
  FileText,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const [user, setUser] = useState<{
    name: string;
    email: string;
    subscription?: "Basic" | "Premium";
    image?: string;
  } | null>(null);

  const [showWelcome, setShowWelcome] = useState(false);
  const [firstLogin, setFirstLogin] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const hasSeenWelcome = localStorage.getItem("hasSeenWelcome");
    if (!hasSeenWelcome) {
      setShowWelcome(true);
      setFirstLogin(true);
      localStorage.setItem("hasSeenWelcome", "true");
    }
  }, []);

  const tooltipText = {
    "XP’s": "Track your interview experience points and progress.",
    "Ask Agent": "Chat with the AI assistant for real-time interview help.",
    Premium: "Unlock exclusive mock interviews and analytics.",
    Resume: "Upload and enhance your professional resume here.",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#edf2f7] via-[#d8ebfa] to-[#7aaedf] relative overflow-hidden text-blue-900">
      {/* Background subtle blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 9 }}
          className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-200/40 blur-3xl rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 10 }}
          className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-300/40 blur-3xl rounded-full"
        />
      </div>

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="backdrop-blur-xl bg-white/70 border-b border-blue-100/50 shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-50"
      >
        <div className="flex items-center gap-6">
          {/* Back to Home */}
          <motion.button
            whileHover={{ scale: 1.15, rotate: -8 }}
            onClick={() => (window.location.href = "/")}
            className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-full transition shadow-sm"
            title="Back to Home"
          >
            <ArrowLeft size={20} />
          </motion.button>

          <h1 className="text-2xl font-extrabold tracking-tight text-blue-900">
            Interview Prep <span className="text-blue-700">AI</span>
          </h1>
        </div>

        {/* Navbar Menu */}
        <div className="flex items-center gap-8 text-sm font-medium relative">
          {[
            { name: "XP’s", icon: Star },
            { name: "Ask Agent", icon: MessageCircle },
            { name: "Premium", icon: Crown },
            { name: "Resume", icon: FileText },
          ].map(({ name, icon: Icon }) => (
            <motion.div
              key={name}
              onMouseEnter={() => setHoveredItem(name)}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative flex items-center gap-1 cursor-pointer"
            >
              <button className="flex items-center gap-1 hover:text-blue-600 transition">
                <Icon size={16} /> {name}
              </button>

              <AnimatePresence>
                {hoveredItem === name && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 bg-white border border-blue-100 shadow-lg rounded-xl px-4 py-2 text-xs text-blue-800 whitespace-nowrap"
                  >
                    {tooltipText[name as keyof typeof tooltipText]}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}

          {/* Profile Section */}
          {user && (
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-3 bg-blue-100/60 hover:bg-blue-200/60 px-4 py-2 rounded-full border border-blue-200 transition"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover border border-blue-200"
                  />
                ) : (
                  <div className="w-8 h-8 bg-blue-700 text-white flex items-center justify-center rounded-full font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span>{user.name}</span>
              </motion.button>

              {/* Profile Card */}
              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-64 bg-white border border-blue-100 shadow-lg rounded-2xl p-5 text-sm text-blue-900 z-50"
                  >
                    <div className="flex flex-col items-center text-center">
                      <img
                        src={
                          user.image ||
                          "https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                        }
                        alt="Profile"
                        className="w-16 h-16 rounded-full mb-3 border border-blue-200"
                      />
                      <h3 className="font-semibold text-blue-900 text-lg">
                        {user.name}
                      </h3>
                      <p className="text-blue-700 text-sm">{user.email}</p>
                      <p className="mt-2 text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                        Subscription:{" "}
                        <span className="font-medium">
                          {user.subscription || "Basic"}
                        </span>
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        onClick={() => {
                          localStorage.removeItem("user");
                          window.location.href = "/";
                        }}
                        className="mt-4 flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition"
                      >
                        <LogOut size={16} /> Log out
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.nav>

      {/* DASHBOARD CONTENT */}
      <main className="p-10 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-semibold mb-3 text-blue-950"
        >
          Your Sessions
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-blue-800 text-lg mb-8"
        >
          {user
            ? firstLogin
              ? `Welcome, ${user.name}! 👋`
              : `Welcome back, ${user.name}! 🚀`
            : "Loading your profile..."}
        </motion.p>

        {/* Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 border border-blue-100 rounded-2xl p-6 shadow-md backdrop-blur-sm"
        >
          <p className="text-gray-600">
            No sessions yet. Click “+ Create Session” to get started.
          </p>
        </motion.div>

        {/* Create Session Button (Enhanced) */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-8 right-8 
          bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#1e40af]
          hover:from-[#1e40af] hover:via-[#1e3a8a] hover:to-[#172554]
          text-white px-7 py-3 rounded-full font-semibold shadow-[0_0_25px_rgba(37,99,235,0.6)]
          transition-all duration-300 ease-out border border-blue-200/40"
        >
          + Create Session
        </motion.button>
      </main>

      {/* WELCOME POPUP */}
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
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center relative border border-blue-100"
            >
              <button
                onClick={() => setShowWelcome(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
              >
                <X size={20} />
              </button>

              <h2 className="text-3xl font-bold text-blue-950">
                {firstLogin ? "Welcome" : "Welcome back"},{" "}
                <span className="text-blue-600">{user?.name || "User"}</span> 🎉
              </h2>
              <p className="text-gray-600 mt-3">
                {firstLogin
                  ? "Let’s kickstart your journey with your first interview session!"
                  : "Ready to continue your interview prep journey?"}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowWelcome(false)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full shadow-lg transition"
              >
                + Create Session
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
