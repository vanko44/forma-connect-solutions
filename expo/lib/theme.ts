import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// FORMA: the company's own badge on the phone — warm black, bone white, one bronze; things settle, never bounce.
// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#ffffff",
    foreground: "#171513",
    card: "#f5f4f2",
    cardForeground: "#171513",
    primary: "#1b1916",
    primaryForeground: "#f1ede4",
    secondary: "#efedea",
    secondaryForeground: "#171513",
    muted: "#efedea",
    mutedForeground: "#5f5a53",
    accent: "#7a5f41",
    // Fill of the main action: dark enough for a white label in both appearances.
    action: "#6b5338",
    // Words and symbols set on a photograph, the same in both appearances.
    heroInk: "#f1ede4",
    destructive: "#b3261e",
    destructiveForeground: "#ffffff",
    border: "#e4e1dc",
    input: "#efedea",
  },
  dark: {
    background: "#0c0b0a",
    foreground: "#f1ede4",
    card: "#1a1816",
    cardForeground: "#f1ede4",
    primary: "#ece7dc",
    primaryForeground: "#14120f",
    secondary: "#24211e",
    secondaryForeground: "#f1ede4",
    muted: "#24211e",
    mutedForeground: "#a39d93",
    accent: "#c9b08d",
    action: "#6b5338",
    // Words and symbols set on a photograph, the same in both appearances.
    heroInk: "#f1ede4",
    destructive: "#ff6b5e",
    destructiveForeground: "#14120f",
    border: "#2c2926",
    input: "#24211e",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
