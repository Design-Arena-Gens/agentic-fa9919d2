"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "ingest", label: "Raw Docs", headline: "Semantic Ingestion", x: 12, y: 24, hue: 150 },
  { id: "normalize", label: "Normalization", headline: "Policy-Safe Fabric", x: 36, y: 58, hue: 210 },
  { id: "graph", label: "Knowledge Graph", headline: "Ontologies in Motion", x: 58, y: 22, hue: 120 },
  { id: "reason", label: "Reasoning Mesh", headline: "Agent Readiness", x: 74, y: 54, hue: 260 },
  { id: "act", label: "Action Layer", headline: "Executable Playbooks", x: 52, y: 78, hue: 320 }
];

const beams = [
  { from: "ingest", to: "normalize", delay: 0 },
  { from: "normalize", to: "graph", delay: 0.2 },
  { from: "graph", to: "reason", delay: 0.35 },
  { from: "reason", to: "act", delay: 0.5 }
];

const nodeVariants = {
  initial: { opacity: 0, scale: 0.6 },
  animate: (i: number) => ({
    opacity: 1,
    scale: [1, 1.1, 1],
    transition: { delay: i * 0.1, repeat: Infinity, repeatDelay: 1.8, duration: 1.8, ease: "easeInOut" }
  })
};

export function DataPulse() {
  return (
    <div className="relative isolate h-[420px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,228,156,0.24),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(80,110,255,0.18),_transparent_45%)]" />
      <motion.div
        className="absolute inset-0"
        initial={{ rotate: -3 }}
        animate={{ rotate: 3 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <div className="absolute inset-6 rounded-[28px] border border-white/5 bg-ink-900/50 backdrop-blur-sm" />
      </motion.div>
      {beams.map((beam, index) => {
        const fromNode = nodes.find((n) => n.id === beam.from)!;
        const toNode = nodes.find((n) => n.id === beam.to)!;
        const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
        const length = Math.hypot(toNode.x - fromNode.x, toNode.y - fromNode.y);

        return (
          <motion.div
            key={`${beam.from}-${beam.to}`}
            className="absolute origin-left"
            style={{
              left: `${fromNode.x}%`,
              top: `${fromNode.y}%`,
              width: `${length}%`,
              rotate: `${(angle * 180) / Math.PI}deg`
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: beam.delay, ease: "easeInOut" }}
          >
            <div className="h-[2px] w-full bg-gradient-to-r from-acid-500/70 via-white to-acid-500/0" />
          </motion.div>
        );
      })}
      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          custom={index}
          variants={nodeVariants}
          initial="initial"
          animate="animate"
          className="absolute flex h-24 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-3xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            boxShadow: `0 0 40px rgba(114, 241, 184, 0.25)`
          }}
        >
          <motion.div
            className="h-10 w-10 rounded-full"
            style={{ background: `linear-gradient(135deg, hsla(${node.hue}, 80%, 65%, 0.95), rgba(255,255,255,0.6))` }}
            animate={{ scale: [1, 1.15, 1], boxShadow: [
              `0 0 0 rgba(114, 241, 184, 0)`,
              `0 0 40px rgba(114, 241, 184, 0.45)`,
              `0 0 0 rgba(114, 241, 184, 0)`
            ] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.2 }}
          />
          <div className="text-xs font-medium uppercase tracking-wide text-white/60">{node.label}</div>
          <div className="text-sm font-semibold text-white">{node.headline}</div>
        </motion.div>
      ))}
      <motion.div
        className="absolute inset-x-10 bottom-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-sm text-white/70 backdrop-blur"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span>
          Streaming governance-grade signals for agents, copilots, and analytics stacks in under 6 weeks.
        </span>
        <span className="rounded-full bg-acid-500/20 px-3 py-1 text-acid-400">SOC2 • ISO27001 • Zero retention</span>
      </motion.div>
    </div>
  );
}
