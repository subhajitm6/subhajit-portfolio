import { useState, useEffect, useCallback } from 'react';
import {
  THEMES,
  THEME_STORAGE_KEY,
  getInitialThemeId,
  getThemeById,
  applyThemeToDocument,
} from '../config/themes';
import { ThemeContext } from './themeContextObject';

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeIdState] = useState(() => {
    const initial = getInitialThemeId();
    applyThemeToDocument(initial);
    return initial;
  });

  useEffect(() => {
    applyThemeToDocument(themeId);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage write errors
    }
  }, [themeId]);

  const setTheme = useCallback((nextId) => {
    const resolved = getThemeById(nextId);
    applyThemeToDocument(resolved.id);
    setThemeIdState(resolved.id);
  }, []);

  const currentTheme = getThemeById(themeId);

  return (
    <ThemeContext.Provider
      value={{
        themeId: currentTheme.id,
        currentTheme,
        themes: THEMES,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
