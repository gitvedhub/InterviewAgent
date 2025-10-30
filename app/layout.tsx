import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Interview AI Coach",
  description: "Prepare for interviews with AI assistance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-blue-50 min-h-screen text-gray-900 font-sans">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
