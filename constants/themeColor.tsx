import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { TextStyle, useColorScheme } from "react-native";

type ThemeMode = "system" | "light" | "dark";

interface Colors {
  dark: string;
  success: string;
  primary: string;
  danger: string;
  info: string;
  background: string;
  text: string;
  border: string;
  waiting: string
}

interface ThemeContextType {
  mode: ThemeMode;
  isDark: boolean;
  setMode: (m: ThemeMode) => Promise<void>;
  toggleTheme: () => Promise<void>;
  colors: Colors;
  typography: {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
  };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  borderRadius: { sm: number; md: number; lg: number; xl: number };
}

const STORAGE_KEY = "@app:theme_mode";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemColor = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("system");

  // load saved preference once
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved === "light" || saved === "dark" || saved === "system") {
          setModeState(saved);
        }
      } catch (e) {
        console.warn("ThemeProvider: failed to load theme from storage", e);
      }
    })();
  }, []);

  const isDark = useMemo(() => {
    if (mode === "system") return systemColor === "dark";
    return mode === "dark";
  }, [mode, systemColor]);

  const setMode = async (m: ThemeMode) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, m);
    } catch (e) {
      console.warn("ThemeProvider: failed to save theme to storage", e);
    }
    setModeState(m);
  };

  const toggleTheme = async () => {
    if (mode === "light") {
      await setMode("dark");
    } else if (mode === "dark") {
      await setMode("light");
    } else {
      const target = systemColor === "dark" ? "light" : "dark";
      await setMode(target);
    }
  };

  const darkColors: Colors = {
    dark: "#424242",
    success: "#9fc131",
    primary: "#424242",
    danger: "#DB4618FF",
    info: "#17a2b8",
    background: "#0B0B0B",
    text: "#FFFFFF",
    border: "#FFFFFF",
    waiting: "#fbcabb"
  };

  const lightColors: Colors = {
    dark: "#424242",
    success: "#C5F81E",
    primary: "#f24e1e",
    danger: "#F53F07",
    info: "#000000",
    background: "#FFFFFF",
    text: "#111827",
    border: "#BEBCBCFF",
    waiting: "#fbcabb"

  };

  const colors = useMemo(() => (isDark ? darkColors : lightColors), [isDark]);

  const value = useMemo<ThemeContextType>(
    () => ({
      mode,
      isDark,
      setMode,
      toggleTheme,
      colors,
      typography: {
        h1: { fontSize: 32, fontWeight: "bold", lineHeight: 40 },
        h2: { fontSize: 24, fontWeight: "bold", lineHeight: 32 },
        h3: { fontSize: 20, fontWeight: "600", lineHeight: 28 },
        body: { fontSize: 16, lineHeight: 24 },
        caption: { fontSize: 12, lineHeight: 16 },
      },
      spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
      borderRadius: { sm: 4, md: 8, lg: 12, xl: 16 },
    }),
    [mode, isDark, colors],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
};
