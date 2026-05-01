import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const logoUrl = "/assets/nexa-logo.png";
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg overflow-hidden">
                <img src={logoUrl} alt="NEXA AI logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-bold">NEXA AI</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your AI relationship and networking assistant. Stay connected, even when life gets busy.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Product</h4>
            <div className="space-y-2">
              <a href="#features" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#privacy" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Support</h4>
            <div className="space-y-2">
              <a href="mailto:support@nexaai.com" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">support@nexaai.com</a>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Help Center</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border/50 mt-8 pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NEXA AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
