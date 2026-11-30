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
      {/* 1. Initial Gallery View (Clean 3-image preview with hover cue) */}
      <div
        onClick={() => setIsOverlayOpen(true)}
        className="group relative flex flex-col items-center select-none w-full max-w-[540px] sm:max-w-[620px] lg:max-w-[660px] cursor-pointer"
        style={{ perspective: '1100px' }}
        title="Click to view full photo gallery"
      >
        <div
          className="relative w-full h-[380px] sm:h-[440px] md:h-[480px] flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Left card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[230px] sm:w-[270px] md:w-[310px] h-[330px] sm:h-[390px] md:h-[430px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(-48%) translateZ(-30px) rotateY(18deg) scale(0.86)',
              zIndex: 20,
              opacity: 0.75,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#4DB6D6]/30 bg-[#104E6F] shadow-lg">
              <img
                src={previewItems[0].src}
                alt={previewItems[0].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[#0B2A3D]/40 transition-colors group-hover:bg-[#0B2A3D]/25" />
            </div>
          </div>

          {/* Right card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[230px] sm:w-[270px] md:w-[310px] h-[330px] sm:h-[390px] md:h-[430px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(48%) translateZ(-30px) rotateY(-18deg) scale(0.86)',
              zIndex: 20,
              opacity: 0.75,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#4DB6D6]/30 bg-[#104E6F] shadow-lg">
              <img
                src={previewItems[2].src}
                alt={previewItems[2].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[#0B2A3D]/40 transition-colors group-hover:bg-[#0B2A3D]/25" />
            </div>
          </div>

          {/* Center main card */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[280px] md:w-[320px] h-[340px] sm:h-[400px] md:h-[450px] transition-all duration-500 ease-out origin-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(0%) translateZ(40px) rotateY(0deg) scale(1)',
              zIndex: 30,
              opacity: 1,
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#1EFEA0] group-hover:border-[#4DB6D6] bg-[#104E6F] shadow-xl transition-colors duration-300">
              <img
                src={previewItems[1].src}
                alt={previewItems[1].alt || 'Gallery photo'}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
                draggable={false}
              />
              {/* Subtle hover overlay badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A3D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#104E6F]/90 border border-[#1EFEA0]/40 text-[#E6F6FF] text-xs font-mono tracking-wider">
                  <HiArrowsExpand className="w-3.5 h-3.5 text-[#1EFEA0]" />
                  Open Gallery
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal indicator pill */}
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#104E6F]/70 border border-[#4DB6D6]/30 text-[11px] font-mono text-[#A9E4F7] group-hover:border-[#1EFEA0]/50 group-hover:text-[#E6F6FF] transition-all">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1EFEA0]" />
          <span>{images.length} Photos • Click to expand</span>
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
                  className="fixed inset-0 z-[9990] bg-[#0B2A3D]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
                >
                  {/* Modal Container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 15 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-3xl bg-[#0B2A3D] border border-[#4DB6D6]/30 shadow-2xl overflow-hidden"
                  >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[#4DB6D6]/20 bg-[#104E6F]/40 flex-shrink-0">
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1EFEA0]" />
                        <div>
                          <h3 className="text-base sm:text-lg font-bold font-heading text-[#E6F6FF]">
                            Photo Gallery
                          </h3>
                          <p className="text-xs text-[#A9E4F7]">
                            {images.length} Curated Portraits & Moments
                          </p>
                        </div>
                      </div>

                      {/* Close Button */}
                      <button
                        type="button"
                        onClick={() => setIsOverlayOpen(false)}
                        aria-label="Close gallery"
                        className="p-2 rounded-xl bg-[#0B2A3D] hover:bg-[#104E6F] text-[#A9E4F7] hover:text-[#E6F6FF] border border-[#4DB6D6]/30 hover:border-[#1EFEA0]/50 transition-all cursor-pointer"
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
                              className="group/card mb-4 sm:mb-6 break-inside-avoid relative rounded-2xl overflow-hidden border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/60 bg-[#104E6F]/50 transition-all cursor-pointer shadow-md"
                            >
                              <img
                                src={item.src}
                                alt={item.alt || `Photo ${index + 1}`}
                                className="w-full h-auto object-cover block transition-transform duration-500 group-hover/card:scale-105"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A3D]/90 via-[#0B2A3D]/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <p className="text-xs sm:text-sm font-semibold text-[#E6F6FF]">
                                  {item.alt || `Photo ${index + 1}`}
                                </p>
                                <span className="text-[10px] text-[#1EFEA0] mt-1 font-mono flex items-center gap-1">
                                  <HiArrowsExpand className="w-3 h-3" />
                                  Click to expand
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Footer status */}
                    <div className="px-6 py-3 border-t border-[#4DB6D6]/20 bg-[#104E6F]/30 flex items-center justify-between text-xs text-[#A9E4F7]">
                      <span>Click any image for full view</span>
                      <span className="font-mono text-[#1EFEA0]">Press ESC to close</span>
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
                  className="fixed inset-0 z-[9995] bg-[#0B2A3D]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
                >
                  {/* Close Button Top Right */}
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    aria-label="Close photo view"
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2.5 rounded-full bg-[#104E6F] hover:bg-[#1EFEA0] text-[#E6F6FF] hover:text-[#0B2A3D] border border-[#4DB6D6]/40 transition-all cursor-pointer shadow-lg"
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
                    className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden border border-[#4DB6D6]/40 bg-[#104E6F]/30 shadow-2xl flex flex-col items-center"
                  >
                    <img
                      src={selectedImage.src}
                      alt={selectedImage.alt || 'Enlarged photo'}
                      className="max-w-full max-h-[75vh] object-contain rounded-t-xl"
                    />
                    {selectedImage.alt && (
                      <div className="w-full px-5 py-3 bg-[#0B2A3D] border-t border-[#4DB6D6]/20 text-center">
                        <p className="text-sm font-medium text-[#E6F6FF]">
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
