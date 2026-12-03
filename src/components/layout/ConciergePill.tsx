'use client';

import { motion } from 'framer-motion';

export function ConciergePill() {
  return (
    <motion.a
      href="#whatsapp-channel"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className="fixed bottom-6 right-6 z-30 hidden items-center gap-2.5 border border-[#e9e1dc] bg-[#291c17] px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#f6efee] shadow-xl transition-colors hover:bg-[#4b362e] sm:inline-flex"
    >
      <img
        src="/images/whatsapp-icon.png"
        alt=""
        aria-hidden="true"
        className="size-[18px] object-contain"
      />
      <span>WhatsApp Updates</span>
    </motion.a>
  );
}
