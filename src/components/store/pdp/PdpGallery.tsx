'use client';

import { ProductGalleryImage } from '@/types/store';
import {
  CaretLeft,
  CaretRight,
  MagnifyingGlassPlus,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

interface PdpGalleryProps {
  productName: string;
  images: ProductGalleryImage[];
}

export function PdpGallery({ productName, images }: PdpGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [hoverOrigin, setHoverOrigin] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const activeImage = images[activeIndex] ?? images[0];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverOrigin({ x, y });
  };

  return (
    <>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
        {/* Vertical Thumbnail Strip */}
        <div className="flex flex-row gap-2.5 overflow-x-auto pb-1 sm:w-[80px] sm:shrink-0 sm:flex-col sm:overflow-visible sm:pb-0">
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${img.label ?? `image ${idx + 1}`} of ${productName}`}
                className={`relative size-[68px] shrink-0 overflow-hidden rounded-[6px] border transition-all sm:h-[84px] sm:w-[76px] ${
                  isActive
                    ? 'border-[#641D2B] ring-1 ring-[#641D2B]'
                    : 'border-[#e4e4e4] opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={img.cropStyle}
                  className={
                    img.cropStyle
                      ? 'absolute max-w-none'
                      : 'h-full w-full object-cover'
                  }
                />
              </button>
            );
          })}
        </div>

        {/* Main Primary Product Image with Hover Zoom */}
        <div
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setZoomOpen(true)}
          className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[10px] border border-[#f2f2f2] bg-[#F7F2EC]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.22 }}
              style={{
                transformOrigin: `${hoverOrigin.x}% ${hoverOrigin.y}%`,
                transform: isHovering ? 'scale(1.12)' : 'scale(1)',
              }}
              className="relative h-full w-full transition-transform duration-300 ease-out"
            >
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                style={activeImage.cropStyle}
                className={
                  activeImage.cropStyle
                    ? 'absolute max-w-none'
                    : 'h-full w-full object-cover'
                }
              />
            </motion.div>
          </AnimatePresence>

          {activeImage.label && (
            <span className="pointer-events-none absolute left-4 top-4 bg-[#F7F2EC]/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[1.2px] text-[#795448]">
              {activeImage.label}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomOpen(true);
            }}
            aria-label="Open enlarged lightbox"
            className="absolute bottom-4 right-4 z-10 flex size-10 items-center justify-center rounded-full border border-[#e4e4e4] bg-white text-[#25211F] shadow-md transition-transform hover:scale-105 hover:text-[#795448]"
          >
            <MagnifyingGlassPlus size={18} weight="regular" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal with Keyboard & Arrow Navigation */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25211F]/85 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} gallery lightbox`}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 z-20 flex size-10 items-center justify-center rounded-full bg-white text-[#25211F] shadow-lg"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/95 text-[#25211F] shadow-lg sm:left-8"
            >
              <CaretLeft size={20} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/5] max-h-[85vh] w-full max-w-[660px] overflow-hidden rounded-[10px] bg-white"
            >
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                style={activeImage.cropStyle}
                className={
                  activeImage.cropStyle
                    ? 'absolute max-w-none'
                    : 'h-full w-full object-cover'
                }
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next image"
              className="absolute right-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/95 text-[#25211F] shadow-lg sm:right-8"
            >
              <CaretRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
