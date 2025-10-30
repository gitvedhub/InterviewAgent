// app/page.tsx
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";

export default function HomePage() {
  const features = [
    {
      title: "AI-Powered Interview Practice",
      desc: "Experience mock interviews designed from your resume and job description.",
    },
    {
      title: "Detailed Feedback",
      desc: "Receive clear feedback on confidence, concept clarity, and technical accuracy.",
    },
    {
      title: "Resume & JD Oriented",
      desc: "Upload your resume and JD for role-specific question sets.",
    },
  ];

  return (
    <main>
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center mb-10 text-blue-700">
          Why Choose Our Platform
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} title={f.title} desc={f.desc} />
          ))}
        </div>
      </section>
      <footer className="text-center py-8 text-sm text-gray-600">
        © 2025 Interview AI Coach
      </footer>
    </main>
  );
}
