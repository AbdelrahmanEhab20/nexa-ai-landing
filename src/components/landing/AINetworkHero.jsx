import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, ArrowRight, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AINetworkHero() {
  const [nodes, setNodes] = useState([]);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/download");
  };

  useEffect(() => {
    const centerX = 200;
    const centerY = 200;
    const radius = 120;
    const nodeCount = 8;
    const newNodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      newNodes.push({
        id: i,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
      });
    }
    setNodes(newNodes);
  }, []);

  const glowDots = [
    { x: 180, y: 60 },
    { x: 250, y: 100 },
    { x: 320, y: 140 },
    { x: 330, y: 220 },
    { x: 280, y: 300 },
    { x: 180, y: 320 },
    { x: 100, y: 280 },
    { x: 70, y: 180 },
    { x: 90, y: 100 },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex flex-col items-center gap-4 max-w-2xl relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          AI-Powered Relationship Intelligence
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-center text-white">
          Never lose the people who <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">matter</span>.
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed text-center max-w-lg">
          NEXA AI helps you stay close to family, nurture friendships, grow your network,
          and follow through on the relationships that shape your life.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative w-full max-w-sm h-72">
        <svg width="100%" height="100%" viewBox="0 0 400 400" className="w-full h-full">
          {nodes.map((node, i) => {
            const nextNode = nodes[(i + 1) % nodes.length];
            return (
              <motion.line
                key={`line-${i}`}
                x1={node.x}
                y1={node.y}
                x2={nextNode?.x}
                y2={nextNode?.y}
                stroke="rgba(168, 85, 247, 0.3)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
              />
            );
          })}
          {nodes.map((node, i) => (
            <motion.line
              key={`spoke-${i}`}
              x1={node.x}
              y1={node.y}
              x2={200}
              y2={200}
              stroke="rgba(168, 85, 247, 0.2)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.4 + i * 0.05 }}
            />
          ))}
          {glowDots.map((dot, i) => (
            <motion.circle
              key={`glow-${i}`}
              cx={dot.x}
              cy={dot.y}
              r="4"
              fill="rgb(168, 85, 247)"
              initial={{ opacity: 0, r: 2 }}
              animate={{ opacity: [0.4, 1, 0.4], r: [2, 5, 2] }}
              transition={{ duration: 2.5, delay: i * 0.15, repeat: Infinity }}
              filter="url(#glow)"
            />
          ))}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <motion.circle
            cx="200"
            cy="200"
            r="40"
            fill="none"
            stroke="rgb(168, 85, 247)"
            strokeWidth="2"
            initial={{ r: 30 }}
            animate={{ r: 40 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
          <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" strokeDasharray="5,5" />
          {nodes.map((node) => (
            <g key={`node-${node.id}`}>
              <motion.circle cx={node.x} cy={node.y} r="20" fill="rgb(79, 39, 131)" stroke="rgb(168, 85, 247)" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.6, delay: 0.3 + node.id * 0.05 }} />
              <Users x={node.x - 6} y={node.y - 6} width="12" height="12" className="text-purple-300" fill="rgb(216, 180, 254)" />
            </g>
          ))}
          <text x="200" y="205" textAnchor="middle" className="text-sm font-bold fill-purple-300" fontSize="20" fontFamily="Inter, sans-serif">AI</text>
        </svg>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="flex flex-col items-center gap-4 mt-8 relative z-20">
        <button onClick={handleGetStarted} className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-purple-500/50">
          Get Started Free
          <ArrowRight className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Shield className="w-4 h-4" />
          <span>Privacy-first design. Your data stays yours.</span>
        </div>
      </motion.div>
    </div>
  );
}
