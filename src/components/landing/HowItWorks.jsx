import React from "react";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Connect your contacts", desc: "Import your existing contacts and let NEXA organize them into smart relationship circles." },
  { num: "02", title: "Set your goals", desc: "Tell NEXA what matters — family closeness, professional growth, social habits, or all of the above." },
  { num: "03", title: "Get smart plans", desc: "NEXA creates personalized outreach plans with suggested messages, calls, and follow-ups." },
  { num: "04", title: "Stay connected", desc: "Follow through with AI assistance. NEXA tracks progress and gently nudges you to stay present." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Simple to start.
            <br />
            <span className="text-gradient">Powerful to use.</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="text-5xl font-bold text-gradient mb-4 font-display">{s.num}</div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
