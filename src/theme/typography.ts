import { Platform } from 'react-native';

export const fontFamily = {
  display: Platform.select({ ios: 'Fraunces_600SemiBold', android: 'Fraunces_600SemiBold', default: 'Fraunces_600SemiBold' }),
  displayItalic: Platform.select({ ios: 'Fraunces_500Medium_Italic', android: 'Fraunces_500Medium_Italic', default: 'Fraunces_500Medium_Italic' }),
  heading: 'Manrope_700Bold',
  semibold: 'Manrope_600SemiBold',
  medium: 'Manrope_500Medium',
  regular: 'Manrope_400Regular',
};

export const type = {
  hero: { fontFamily: fontFamily.display, fontSize: 40, lineHeight: 46, letterSpacing: -0.5 },
  h1: { fontFamily: fontFamily.heading, fontSize: 28, lineHeight: 34, letterSpacing: -0.4 },
  h2: { fontFamily: fontFamily.heading, fontSize: 22, lineHeight: 28, letterSpacing: -0.3 },
  h3: { fontFamily: fontFamily.semibold, fontSize: 18, lineHeight: 24, letterSpacing: -0.2 },
  bodyLarge: { fontFamily: fontFamily.regular, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 21 },
  bodyMedium: { fontFamily: fontFamily.medium, fontSize: 15, lineHeight: 21 },
  caption: { fontFamily: fontFamily.medium, fontSize: 13, lineHeight: 17 },
  micro: { fontFamily: fontFamily.semibold, fontSize: 11, lineHeight: 14, letterSpacing: 0.4 },
  quote: { fontFamily: fontFamily.displayItalic, fontSize: 19, lineHeight: 27 },
} as const;
