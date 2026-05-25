"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        className="flex max-w-md flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/[0.06]"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <AlertTriangle className="h-8 w-8 text-white/40" />
        </motion.div>

        <h2 className="mb-2 text-2xl font-bold text-white/90">
          Something went wrong
        </h2>
        <p className="mb-6 text-sm text-white/35">
          {error.message || "Failed to load dashboard data. Please check your database connection and try again."}
        </p>

        <button
          onClick={reset}
          className="group flex items-center gap-2 rounded-xl bg-white/[0.05] border border-white/[0.06] px-6 py-3 text-sm font-medium text-white/70 transition-all hover:bg-white/[0.08] hover:border-white/[0.1]"
        >
          <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180" />
          Try again
        </button>
      </motion.div>
    </div>
  );
}
