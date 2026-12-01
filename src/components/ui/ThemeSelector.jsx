import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiColorSwatch, HiChevronDown, HiCheck } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';

const ThemeSelector = ({ onOpen }) => {
  const { themeId, currentTheme, themes, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next && onOpen) {
      onOpen();
    }
  };

  const handleSelect = (id) => {
    setTheme(id);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative flex-shrink-0">
      <button
        type="button"
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select color theme (current: ${currentTheme.name})`}
        className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-full border transition-all duration-200 cursor-pointer text-[10px] xl:text-[11px] font-bold uppercase tracking-wider font-display whitespace-nowrap ${
          isOpen
            ? 'bg-theme-3/50 border-theme-4 text-theme-6'
            : 'bg-theme-2 hover:bg-theme-3/40 border-theme-3 hover:border-theme-4 text-theme-5 hover:text-theme-6'
        }`}
      >
        <HiColorSwatch className="w-4 h-4 text-theme-4 flex-shrink-0" />
        <span className="hidden sm:inline">Theme</span>
        <span
          className="w-2.5 h-2.5 rounded-full border border-theme-5/60 flex-shrink-0"
          style={{ backgroundColor: currentTheme.colors[3] }}
        />
        <HiChevronDown
          className={`w-3.5 h-3.5 text-theme-5 transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-180 text-theme-4' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            role="listbox"
            aria-label="Color themes"
            className="fixed sm:absolute right-4 sm:right-0 top-[68px] sm:top-auto sm:mt-3 w-[calc(100vw-2rem)] sm:w-80 rounded-2xl bg-theme-1/95 backdrop-blur-xl border border-theme-3 shadow-2xl overflow-hidden z-[95]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-theme-3/80 bg-theme-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HiColorSwatch className="w-4 h-4 text-theme-4" />
                <span className="text-xs font-bold font-heading tracking-wider uppercase text-theme-6">
                  Select Theme
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-theme-3/45 border border-theme-3 text-theme-5">
                {themes.length} Presets
              </span>
            </div>

            {/* Theme List (scrollable for small viewports) */}
            <div className="p-2 space-y-1 max-h-[65vh] overflow-y-auto">
              {themes.map((theme) => {
                const isActive = theme.id === themeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleSelect(theme.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer group ${
                      isActive
                        ? 'bg-theme-2 border-theme-4 text-theme-6'
                        : 'bg-transparent border-transparent hover:bg-theme-3/35 hover:border-theme-3 text-theme-5 hover:text-theme-6'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 border transition-colors ${
                          isActive
                            ? 'bg-signature border-signature text-theme-1'
                            : 'border-theme-3 group-hover:border-signature/70'
                        }`}
                      >
                        {isActive && <HiCheck className="w-3 h-3" />}
                      </span>
                      <span className={`text-xs font-semibold truncate ${isActive ? 'text-theme-6' : 'text-theme-5 group-hover:text-theme-6'}`}>
                        {theme.name}
                      </span>
                    </div>

                    {/* 6-Color Miniature Palette Preview */}
                    <div
                      className="flex items-center rounded-md overflow-hidden border border-theme-3 flex-shrink-0"
                      aria-hidden="true"
                    >
                      {theme.colors.map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-4 block"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
