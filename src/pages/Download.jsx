import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const ICON_URL = "/assets/nexa-logo.png";
const APP_STORE_URL = "#";
const PLAY_STORE_URL = "#";

function detectPlatform() {
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) return "ios";
  return "both";
}

export default function Download() {
  const [platform, setPlatform] = useState("both");
  useEffect(() => setPlatform(detectPlatform()), []);
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-16">
      <Link to="/" className="absolute top-5 left-5 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center text-center max-w-sm w-full">
        <div className="w-20 h-20 rounded-2xl mb-6 shadow-lg overflow-hidden flex items-center justify-center" style={{ backgroundColor: "transparent" }}>
          <img src={ICON_URL} alt="NEXA AI" className="w-28 h-28 object-cover scale-110" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-2">Get NEXA AI</h1>
        <p className="text-muted-foreground text-sm mb-10">
          Download the app and start nurturing the relationships that matter most.
        </p>
        {(platform === "ios" || platform === "both") && (
          <a href={APP_STORE_URL} className="w-full mb-3">
            <div className="h-14 w-52 mx-auto flex items-center justify-center animate-pulse">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="max-h-full max-w-full object-contain animate-[spin_6s_linear_infinite]"
              />
            </div>
          </a>
        )}
        {(platform === "android" || platform === "both") && (
          <a href={PLAY_STORE_URL} className="w-full mb-3">
            <div className="h-14 w-52 mx-auto flex items-center justify-center animate-pulse">
              <img
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                className="max-h-full max-w-full object-contain animate-[spin_6s_linear_infinite]"
              />
            </div>
          </a>
        )}
        <div className="mt-2 mb-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="inline-block w-3 h-3 rounded-full border-2 border-muted-foreground/40 border-t-primary animate-spin" />
          <span>Stay tuned.</span>
        </div>
        <p className="text-xs text-muted-foreground mt-6">Available for iOS and Android. Free to download.</p>
      </motion.div>
    </div>
  );
}
