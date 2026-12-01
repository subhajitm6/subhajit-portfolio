import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiArrowsExpand } from 'react-icons/hi';

const ProfileGallery = ({ images = [] }) => {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Normalize images list: ensure at least 3 items for preview representation
  const items = React.useMemo(() => {
    if (!images || images.length === 0) return [];
    if (images.length === 1) return [images[0], images[0], images[0]];
    if (images.length === 2) {
      return [images[0], images[1], images[0]];
    }
    return images;
  }, [images]);

  // Lock body scroll when overlay or lightbox is active
  useEffect(() => {
    if (isOverlayOpen || selectedImage) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOverlayOpen, selectedImage]);

  // Keyboard navigation & closing (Escape key)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedImage) {
          setSelectedImage(null);
        } else if (isOverlayOpen) {
          setIsOverlayOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOverlayOpen, selectedImage]);

  if (items.length === 0) return null;

  // The 3 initial preview slots (0: left, 1: center, 2: right)
  const previewItems = [
    items[(items.length - 1) % items.length],
    items[0],
    items[1 % items.length],
  ];

  return (
    <>
      {/* 1. Initial Gallery View (Clean 3-image preview with responsive touch & hover cues) */}
      <div
        onClick={() => setIsOverlayOpen(true)}
        className="group relative flex flex-col items-center select-none w-full max-w-[300px] min-[375px]:max-w-[360px] sm:max-w-[540px] md:max-w-[620px] lg:max-w-[660px] cursor-pointer overflow-visible"
        style={{ perspective: '1100px' }}
        title="Click to view full photo gallery"
      >
        <div
          className="relative w-full h-[275px] min-[375px]:h-[330px] sm:h-[420px] md:h-[460px] flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Left card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[155px] min-[375px]:w-[190px] sm:w-[255px] md:w-[300px] h-[225px] min-[375px]:h-[275px] sm:h-[370px] md:h-[420px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(-48%) translateZ(-30px) rotateY(18deg) scale(0.86)',
              zIndex: 20,
              opacity: 0.78,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-theme-3 group-hover:border-theme-4/80 bg-theme-2 shadow-lg transition-colors duration-300">
              <img
                src={previewItems[0].src}
                alt={previewItems[0].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-theme-1/45 transition-colors group-hover:bg-theme-2/25" />
            </div>
          </div>

          {/* Right card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[155px] min-[375px]:w-[190px] sm:w-[255px] md:w-[300px] h-[225px] min-[375px]:h-[275px] sm:h-[370px] md:h-[420px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(48%) translateZ(-30px) rotateY(-18deg) scale(0.86)',
              zIndex: 20,
              opacity: 0.78,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-theme-3 group-hover:border-theme-4/80 bg-theme-2 shadow-lg transition-colors duration-300">
              <img
                src={previewItems[2].src}
                alt={previewItems[2].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-theme-1/45 transition-colors group-hover:bg-theme-2/25" />
            </div>
          </div>

          {/* Center main card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[168px] min-[375px]:w-[205px] sm:w-[270px] md:w-[315px] h-[240px] min-[375px]:h-[295px] sm:h-[390px] md:h-[440px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(0%) translateZ(40px) rotateY(0deg) scale(1)',
              zIndex: 30,
              opacity: 1,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-theme-4 group-hover:border-signature bg-theme-2 shadow-xl transition-colors duration-300">
              <img
                src={previewItems[1].src}
                alt={previewItems[1].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              {/* Visible on touch devices, hover reveal on desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-theme-1/90 via-theme-2/25 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 sm:pb-6">
                <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-theme-1/90 border border-signature/80 text-theme-6 text-[10px] sm:text-xs font-mono tracking-wider">
                  <HiArrowsExpand className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-signature" />
                  Open Gallery
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal indicator pill */}
        <div className="mt-2 sm:mt-3 inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-theme-2 border border-theme-3 group-hover:bg-theme-1 group-hover:border-signature/80 text-[10px] sm:text-[11px] font-mono text-theme-5 group-hover:text-theme-6 transition-all">
          <span
            className="w-2 h-2 rounded-full bg-signature blink-dot flex-shrink-0"
            style={{ backgroundColor: 'var(--signature-accent, #1EFFA2)' }}
          />
          <span>{images.length} Photos • Tap to expand</span>
        </div>
      </div>

      {/* Portals to body: Guarantees floating modals appear completely above Navbar (z-[9990]+) */}
      {mounted &&
        createPortal(
          <>
            {/* 2. Floating Gallery Overlay / Modal */}
            <AnimatePresence>
              {isOverlayOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setIsOverlayOpen(false)}
                  className="fixed inset-0 z-[9990] bg-theme-1/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
                >
                  {/* Modal Container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 15 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-6xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-theme-1 border border-theme-3 shadow-2xl overflow-hidden"
                  >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-theme-3 bg-theme-2 flex-shrink-0 gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-signature flex-shrink-0" />
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-bold font-heading text-theme-6 truncate">
                            Photo Gallery
                          </h3>
                          <p className="text-xs text-theme-5 truncate">
                            {images.length} Curated Portraits & Moments
                          </p>
                        </div>
                      </div>

                      {/* Close Button */}
                      <button
                        type="button"
                        onClick={() => setIsOverlayOpen(false)}
                        aria-label="Close gallery"
                        className="p-2 rounded-xl bg-theme-3/45 hover:bg-signature text-theme-6 hover:text-theme-1 border border-theme-3 hover:border-signature transition-all cursor-pointer flex-shrink-0"
                      >
                        <HiX className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Scrollable Gallery Content — Modern Masonry / Irregular Grid */}
                    <div className="overflow-y-auto p-4 sm:p-6 md:p-8 flex-1 scrollbar-thin">
                      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 [column-fill:_balance]">
                        {images.map((item, index) => {
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, delay: index * 0.05 }}
                              whileHover={{ y: -4, transition: { duration: 0.2 } }}
                              onClick={() => setSelectedImage(item)}
                              className="group/card mb-4 sm:mb-6 break-inside-avoid relative rounded-2xl overflow-hidden border border-theme-3 hover:border-signature bg-theme-2 transition-all cursor-pointer shadow-md"
                            >
                              <img
                                src={item.src}
                                alt={item.alt || `Photo ${index + 1}`}
                                className="w-full h-auto object-cover block transition-transform duration-500 group-hover/card:scale-105"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-theme-1/90 via-theme-2/25 to-transparent opacity-100 md:opacity-0 md:group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 sm:p-4">
                                <p className="text-xs sm:text-sm font-semibold text-theme-6">
                                  {item.alt || `Photo ${index + 1}`}
                                </p>
                                <span className="text-[10px] text-signature mt-1 font-mono flex items-center gap-1">
                                  <HiArrowsExpand className="w-3 h-3 text-signature" />
                                  Tap to expand
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Footer status */}
                    <div className="px-4 sm:px-6 py-3 border-t border-theme-3 bg-theme-2/80 flex items-center justify-between gap-2 text-xs text-theme-5 flex-shrink-0">
                      <span>Tap any image for full view</span>
                      <span className="hidden sm:inline-block font-mono text-signature bg-theme-1 px-2.5 py-0.5 rounded border border-signature/50">Press ESC to close</span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3. Lightbox View for individual enlarged image */}
            <AnimatePresence>
              {selectedImage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedImage(null)}
                  className="fixed inset-0 z-[9995] bg-theme-1/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
                >
                  {/* Close Button Top Right */}
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    aria-label="Close photo view"
                    className="absolute top-3 right-3 sm:top-6 sm:right-6 z-10 p-2.5 rounded-full bg-theme-2 hover:bg-signature text-theme-6 hover:text-theme-1 border border-theme-3 hover:border-signature transition-all cursor-pointer shadow-lg"
                  >
                    <HiX className="w-6 h-6" />
                  </button>

                  {/* Enlarged Photo Container */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-4xl max-h-[85dvh] rounded-2xl overflow-hidden border border-theme-3/60 bg-theme-2/40 shadow-2xl flex flex-col items-center"
                  >
                    <img
                      src={selectedImage.src}
                      alt={selectedImage.alt || 'Enlarged photo'}
                      className="max-w-full max-h-[75dvh] object-contain rounded-t-xl"
                    />
                    {selectedImage.alt && (
                      <div className="w-full px-5 py-3 bg-theme-1 border-t border-theme-3/40 text-center">
                        <p className="text-sm font-medium text-theme-6">
                          {selectedImage.alt}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </>
  );
};

export default ProfileGallery;
