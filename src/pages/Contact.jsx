import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageSquare, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function Contact() {
  const logoUrl = "/assets/nexa-logo.png";
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg overflow-hidden">
            <img src={logoUrl} alt="NEXA AI logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold">NEXA AI</span>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold mb-2">Contact & Support</h1>
          <p className="text-muted-foreground mb-8">We're here to help. Reach out anytime.</p>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Mail, title: "Email", desc: "support@nexaai.com" },
            { icon: MessageSquare, title: "Live Chat", desc: "Coming soon" },
            { icon: HelpCircle, title: "FAQ", desc: "Help center" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }} className="bg-card rounded-2xl p-5 border border-border/50 text-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-semibold text-sm">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-xl font-semibold mb-4">Send us a message</h2>
          <div className="bg-card rounded-2xl p-6 border border-border/50 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1.5 block">Name</label><Input placeholder="Your name" className="rounded-xl" /></div>
              <div><label className="text-sm font-medium mb-1.5 block">Email</label><Input type="email" placeholder="you@example.com" className="rounded-xl" /></div>
            </div>
            <div><label className="text-sm font-medium mb-1.5 block">Subject</label><Input placeholder="What's this about?" className="rounded-xl" /></div>
            <div><label className="text-sm font-medium mb-1.5 block">Message</label><Textarea placeholder="Tell us how we can help..." className="rounded-xl min-h-[120px]" /></div>
            <Button className="gradient-primary text-white border-0 rounded-full px-8 h-11">Send Message</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
