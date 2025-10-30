// app/create-session/page.tsx
"use client";
import { useState } from "react";
import { UploadCloud, FileText } from "lucide-react";

export default function CreateSessionPage() {
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [jd, setJd] = useState("");
  const [role, setRole] = useState("");

  function handleResumeUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setResumeName(file.name);
  }

  function handleStartSession() {
    alert("This will start your session later (backend to be added).");
  }

  return (
    <main className="min-h-screen bg-blue-50 py-12">
      <div className="max-w-3xl mx-auto px-6 bg-white shadow-md rounded-2xl p-8 border border-blue-100">
        <h2 className="text-2xl font-semibold text-blue-600 mb-6">
          Create Your Interview Session
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Role
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Frontend Engineer"
              className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Resume
            </label>
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded border border-blue-300 hover:bg-blue-50">
              <UploadCloud size={16} />
              <span>Upload PDF / DOCX</span>
              <input
                onChange={handleResumeUpload}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
              />
            </label>
            {resumeName && (
              <div className="mt-2 text-sm text-gray-600 flex items-center gap-1">
                <FileText size={14} /> {resumeName}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Description
            </label>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the JD here..."
              rows={6}
              className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            onClick={handleStartSession}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium shadow"
          >
            Start Session
          </button>
        </div>
      </div>
    </main>
  );
}
