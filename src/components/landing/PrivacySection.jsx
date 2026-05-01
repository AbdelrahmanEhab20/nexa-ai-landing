import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Eye, Lock, UserCheck } from "lucide-react";

const items = [
  { icon: Shield, title: "Privacy-first design", desc: "Your contacts and calendar data are processed securely and never shared with third parties." },
  { icon: Eye, title: "Transparent AI", desc: "Every suggestion NEXA makes is explainable. You always know why and can dismiss or adjust." },
  { icon: Lock, title: "User-controlled permissions", desc: "You decide what NEXA can access. Revoke any permission at any time." },
  { icon: UserCheck, title: "Consent-based messaging", desc: "NEXA never sends messages without your explicit approval. You're always in control." },
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Built on <span className="text-gradient">trust</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">We believe relationship intelligence must be built on a foundation of privacy and user control.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <Link to="/privacy" className="text-sm text-primary hover:underline underline-offset-4">Read full Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="text-sm text-primary hover:underline underline-offset-4">Read Terms and Conditions</Link>
        </div>
      </div>
    </section>
  );
}
