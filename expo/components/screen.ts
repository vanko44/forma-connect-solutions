import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { space } from "@/lib/theme";

/**
 * Top and bottom padding for a tab screen's scroll content. The phone's tab bar insets content itself (iOS both
 * edges, Android the bottom); Quick view's bar floats, so the content clears it here.
 */
export function useTabScreenPadding(options: { fullBleedTop?: boolean } = {}) {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const manual = options.fullBleedTop === true;
  const top = manual || Platform.OS === "ios" ? 0 : insets.top;
  const bottom =
    Platform.OS === "web"
      ? clearance + space.group
      : manual
        ? insets.bottom + 84 + space.inset
        : space.group;
  return { top, bottom, insetTop: insets.top };
}
