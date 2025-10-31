"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import AuthModal from "./AuthModal";

export default function Hero() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <section className="bg-gradient-to-b from-blue-100 to-blue-50 py-20 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        {/* Left content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl font-bold text-blue-950 leading-tight">
            Ace Your Interviews with{" "}
            <span className="text-blue-600">AI-Driven Coaching</span>
          </h1>
          <p className="mt-6 text-gray-700 text-lg">
            Upload your resume and job description — let our AI take your
            interview and give detailed feedback to help you master every
            question.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <button
              onClick={() => setAuthOpen(true)}
              className="inline-flex items-center gap-3 rounded-full px-8 py-3 bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition"
            >
              Get Started <ArrowRight size={18} />
            </button>
            <a
              href="#features"
              className="inline-flex items-center gap-3 rounded-full px-8 py-3 border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right side preview (video placeholder) */}
        <div className="lg:w-1/2">
          <div className="rounded-2xl border-2 border-blue-200 p-3 shadow-lg bg-white relative overflow-hidden">
            <div className="h-64 flex items-center justify-center text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div>
                <div className="text-lg font-semibold text-blue-700 mb-2">
                  🎬 Video Advertisement Placeholder
                </div>
                <p className="text-sm text-gray-600">
                  This section will feature your app’s promotional or demo video.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </section>
  );
}
