/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors, type ThemeColorName } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

/**
 * Resolves a color for the current theme, using light mode when no scheme is set.
 *
 * @param props - Optional `light` and `dark` overrides for their respective themes.
 * @param colorName - A palette key defined in both `Colors.light` and `Colors.dark`.
 * @returns The current theme's override, or its palette color when the override is missing or empty.
 * @example
 * ```ts
 * const textColor = useThemeColor({}, 'text');
 * const backgroundColor = useThemeColor({ light: '#fff', dark: '#000' }, 'background');
 * ```
 */
export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: ThemeColorName
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}
