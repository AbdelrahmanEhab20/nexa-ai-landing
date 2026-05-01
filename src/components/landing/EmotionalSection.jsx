import React from "react";
import { motion } from "framer-motion";

export default function EmotionalSection({ familyImage }) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={familyImage} alt="A person video calling a loved one, showing genuine warmth and connection" className="rounded-2xl shadow-xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              NEXA helps you stay present <span className="text-gradient">before it's too late</span>.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>The friend who moved cities. The mentor who changed your career. The parent who always answers your call. The colleague who believed in you.</p>
              <p>These relationships don't need grand gestures. They need consistency — a message, a call, a moment of presence.</p>
              <p className="text-foreground font-medium">NEXA AI makes sure you never drift away from the people who shape your life.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
