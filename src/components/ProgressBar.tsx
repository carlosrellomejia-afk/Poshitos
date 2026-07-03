import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { radius } from '../theme/spacing';

type Props = {
  progress: number;
  height?: number;
  color?: string;
  trackColor?: string;
};

export function ProgressBar({ progress, height = 8, color, trackColor }: Props) {
  const { colors } = useTheme();
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(Math.max(0, Math.min(1, progress)) * 100, { duration: 700 });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  return (
    <View
      style={{
        height,
        borderRadius: radius.pill,
        backgroundColor: trackColor ?? colors.surfaceAlt,
        overflow: 'hidden',
      }}
    >
      <Animated.View
        style={[
          { height, borderRadius: radius.pill, backgroundColor: color ?? colors.accent },
          animatedStyle,
        ]}
      />
    </View>
  );
}
