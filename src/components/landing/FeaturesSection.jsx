import React from "react";
import { motion } from "framer-motion";
import { Users, Brain, HeartPulse, MessageSquare, CalendarHeart, Bell, Shield, Sparkles } from "lucide-react";

const features = [
  { icon: Users, title: "Smart Circles", desc: "Organize family, friends, colleagues, and leads into meaningful circles with health scores.", color: "gradient-primary" },
  { icon: Brain, title: "AI Follow-Up Planner", desc: "Get personalized plans to maintain and grow your most important relationships.", color: "gradient-cool" },
  { icon: HeartPulse, title: "Relationship Insights", desc: "See which connections are thriving and which need attention before they fade.", color: "gradient-warm" },
  { icon: MessageSquare, title: "Message Suggestions", desc: "AI-crafted messages for check-ins, follow-ups, congratulations, and reconnections.", color: "gradient-primary" },
  { icon: CalendarHeart, title: "Social Calendar", desc: "Never miss birthdays, anniversaries, or the perfect moment to reach out.", color: "gradient-cool" },
  { icon: Bell, title: "Priority Alerts", desc: "Gentle nudges when loved ones may need your attention or a relationship is fading.", color: "gradient-warm" },
  { icon: Shield, title: "Privacy First", desc: "User-controlled permissions with transparent AI suggestions. Your data stays yours.", color: "gradient-primary" },
  { icon: Sparkles, title: "Event Recommendations", desc: "Discover networking events, meetups, and social opportunities aligned with your goals.", color: "gradient-cool" },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to stay
            <br />
            <span className="text-gradient">meaningfully connected</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            NEXA AI combines relationship intelligence, smart planning, and AI-assisted communication into one beautiful experience.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
              <div className={`w-10 h-10 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
