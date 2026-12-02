export const THEME_STORAGE_KEY = 'portfolio-theme';
export const DEFAULT_THEME_ID = 'arctic-ice';
export const SIGNATURE_ACCENT = '#1EFFA2';

/**
 * 11 Predefined 6-color themes.
 * Color role order per theme:
 * [0] c1: Main page background and darkest base
 * [1] c2: Secondary background, navbar, cards and panels
 * [2] c3: Borders, secondary surfaces, depth and structural accents
 * [3] c4: Primary accent for buttons, links, active states and important UI highlights
 * [4] c5: Secondary text, subtle highlights, icons and supporting accents
 * [5] c6: Primary text, headings and high-contrast readable content
 */
export const THEMES = [
  {
    id: 'midnight-emerald',
    name: 'Midnight Emerald',
    colors: ['#071D16', '#0E3B2E', '#174D38', '#2E7D5B', '#5EBE97', '#D6F7E8'],
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    colors: ['#351016', '#A52E36', '#E25454', '#FF806A', '#FFB29D', '#FFE5DE'],
  },
  {
    id: 'arctic-ice',
    name: 'Arctic Ice',
    colors: ['#0B2A3D', '#104E6F', '#1E7EA0', '#4DB6D6', '#A9E4F7', '#E6F8FF'],
  },
  {
    id: 'royal-sapphire',
    name: 'Royal Sapphire',
    colors: ['#091747', '#0D2C8E', '#1746A2', '#3B82F6', '#7DB2FF', '#E6F0FF'],
  },
  {
    id: 'champagne-gold',
    name: 'Champagne Gold',
    colors: ['#2E1A05', '#5C3311', '#A66B2E', '#D1A450', '#F2D7A4', '#FFF5E1'],
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    colors: ['#381A27', '#6E2D40', '#98546D', '#C27C92', '#E7A9BA', '#F7E4E9'],
  },
  {
    id: 'cyber-lime',
    name: 'Cyber Lime',
    colors: ['#0B1405', '#1F3D0D', '#4A7C0E', '#8FD728', '#C7F45B', '#EAFED6'],
  },
  {
    id: 'teal-ocean',
    name: 'Teal Ocean',
    colors: ['#062C30', '#0B6B6E', '#0FA3AB', '#2ED4C7', '#82ECE4', '#D9FAF6'],
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    colors: ['#24103D', '#4B1E7A', '#7038A5', '#A56DE2', '#D6B6F5', '#F3E8FF'],
  },
  {
    id: 'burn-copper',
    name: 'Burn Copper',
    colors: ['#3B1F0E', '#6A2E14', '#A14E22', '#D2693C', '#E8A067', '#FCE9D8'],
  },
  {
    id: 'chrome-storm',
    name: 'Chrome Storm',
    colors: ['#101316', '#282D32', '#505361', '#858F99', '#C1CAD2', '#F1F4F6'],
  },
];

const parseHex = (hex) => {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return { r, g, b };
};

export const hexToRgbString = (hex) => {
  const { r, g, b } = parseHex(hex);
  return `${r} ${g} ${b}`;
};

const getLuminance = (hex) => {
  const { r, g, b } = parseHex(hex);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

const getContrastRatio = (hexA, hexB) => {
  const l1 = getLuminance(hexA);
  const l2 = getLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Picks either Color 1 (darkest) or Color 6 (lightest) from the same theme
 * so text rendered on Color 4 accent surfaces always achieves optimal readability.
 */
export const getOnAccentColor = (colors) => {
  const [c1, , , c4, , c6] = colors;
  return getContrastRatio(c4, c1) >= getContrastRatio(c4, c6) ? c1 : c6;
};

export const getThemeById = (id) => {
  return THEMES.find((t) => t.id === id) || THEMES.find((t) => t.id === DEFAULT_THEME_ID);
};

export const getInitialThemeId = () => {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_THEME_ID;
};

export const applyThemeToDocument = (themeId) => {
  const theme = getThemeById(themeId);
  if (typeof document === 'undefined') return theme;

  const root = document.documentElement;
  theme.colors.forEach((hex, index) => {
    const pos = index + 1;
    root.style.setProperty(`--theme-c${pos}`, hex);
    root.style.setProperty(`--theme-c${pos}-rgb`, hexToRgbString(hex));
  });

  const onAccent = getOnAccentColor(theme.colors);
  root.style.setProperty('--theme-on-accent', onAccent);
  root.style.setProperty('--theme-on-accent-rgb', hexToRgbString(onAccent));
  root.style.setProperty('--signature-accent', SIGNATURE_ACCENT);
  root.style.setProperty('--signature-accent-rgb', hexToRgbString(SIGNATURE_ACCENT));
  root.setAttribute('data-theme', theme.id);
  root.style.backgroundColor = theme.colors[0];

  return theme;
};
