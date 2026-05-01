import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Sarah M.", role: "Startup Founder", text: "NEXA reminded me to call my mom before a surgery I almost forgot about. That alone made it invaluable.", avatar: "S" },
  { name: "James K.", role: "Sales Director", text: "I went from losing track of 200+ business contacts to having a clear follow-up plan every week. My close rate improved by 30%.", avatar: "J" },
  { name: "Amira R.", role: "Community Leader", text: "Managing relationships across my community used to feel overwhelming. NEXA helps me stay present with everyone who matters.", avatar: "A" },
  { name: "David L.", role: "Busy Professional", text: "I always felt guilty about not keeping in touch with friends. Now NEXA gently reminds me and even suggests what to say.", avatar: "D" },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Loved by people who
            <br />
            <span className="text-gradient">love their people</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-4 text-muted-foreground">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-semibold">{t.avatar}</div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
