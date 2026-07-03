"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";

/** Shown on inner pages only — hero has inline WhatsApp link to reduce clutter */
export function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%20Muhammad%2C%20I%27d%20like%20to%20discuss%20a%20project.`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-[#0d1424]/90 text-emerald-400 shadow-lg backdrop-blur-sm hover:bg-emerald-500/10"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={20} />
    </motion.a>
  );
}
