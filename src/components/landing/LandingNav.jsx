import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ICON_URL = "/assets/nexa-logo.png";

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: "transparent" }}>
              <img src={ICON_URL} alt="NEXA AI" className="w-full h-full object-fill" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">NEXA AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-300 hover:text-white transition-colors">How It Works</a>
            <a href="#privacy" className="text-sm text-slate-300 hover:text-white transition-colors">Privacy</a>
            <Link to="/download">
              <Button size="sm" className="gradient-primary text-white border-0 rounded-full px-6">Get Started</Button>
            </Link>
          </div>
          <button className="hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {false && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden border-t border-border/50 glass">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-sm py-2" onClick={() => setOpen(false)}>Features</a>
              <a href="#how-it-works" className="block text-sm py-2" onClick={() => setOpen(false)}>How It Works</a>
              <a href="#privacy" className="block text-sm py-2" onClick={() => setOpen(false)}>Privacy</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
