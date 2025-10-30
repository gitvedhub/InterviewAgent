// app/components/FeatureCard.tsx
export default function FeatureCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm hover:shadow-md transition">
      <h3 className="font-semibold text-blue-600 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}
