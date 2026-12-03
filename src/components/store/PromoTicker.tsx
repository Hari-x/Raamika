'use client';

import { Sparkle } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

const MESSAGE = 'EARLY CHRISTMAS SALES GOING FOR 35% OFF ALL PRODUCT';

export function PromoTicker() {
  const items = Array.from({ length: 6 });

  return (
    <div className="mt-[72px] flex h-[40px] w-full items-center overflow-hidden bg-[#6c4f44] text-white">
      <motion.div
        className="flex shrink-0 items-center gap-[30px] pr-[30px]"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {[...items, ...items].map((_, idx) => (
          <div key={idx} className="flex shrink-0 items-center gap-[30px]">
            <span className="whitespace-nowrap text-[13px] font-semibold tracking-[0.52px]">
              {MESSAGE}
            </span>
            <Sparkle size={10} weight="fill" className="shrink-0 text-white" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
