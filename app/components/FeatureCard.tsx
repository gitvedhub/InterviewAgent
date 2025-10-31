"use client";

import { motion } from "framer-motion";

export default function FeatureCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 220, damping: 15 }}
      className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <h3 className="font-semibold text-blue-700 text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
