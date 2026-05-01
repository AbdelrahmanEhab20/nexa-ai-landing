import React from "react";
import { motion } from "framer-motion";
import { UserX, Clock, TrendingDown, Wifi } from "lucide-react";

const problems = [
  { icon: UserX, title: "Contacts are static", desc: "Your phone holds hundreds of names, but no context about who matters most or when you last connected." },
  { icon: Clock, title: "Life gets busy", desc: "Weeks turn into months. By the time you remember to reach out, the connection has already faded." },
  { icon: TrendingDown, title: "Relationships fade silently", desc: "High-value relationships get neglected. You often remember too late to check in." },
  { icon: Wifi, title: "Networking is reactive", desc: "You meet great people but follow-up is manual, inconsistent, and easily forgotten." },
];

export default function ProblemSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Relationships don't usually break.
            <br />
            <span className="text-muted-foreground">They fade.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The people who matter most deserve more than an occasional thought. But staying connected takes intentional effort.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                <p.icon className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
