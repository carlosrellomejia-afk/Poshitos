import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { fontFamily } from '../theme/typography';

type Props = {
  nameA: string;
  nameB: string;
  size?: number;
};

function initials(name: string) {
  return name.trim().charAt(0).toUpperCase();
}

export function AvatarPair({ nameA, nameB, size = 56 }: Props) {
  const { colors } = useTheme();

  const Avatar = ({ name, colorsGrad }: { name: string; colorsGrad: [string, string] }) => (
    <LinearGradient
      colors={colorsGrad}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: colors.background,
      }}
    >
      <Text style={{ color: '#fff', fontFamily: fontFamily.heading, fontSize: size * 0.36 }}>
        {initials(name)}
      </Text>
    </LinearGradient>
  );

  return (
    <View style={{ flexDirection: 'row' }}>
      <Avatar name={nameA} colorsGrad={[colors.accent, colors.accentDeep]} />
      <View style={{ marginLeft: -size * 0.32 }}>
        <Avatar name={nameB} colorsGrad={['#D9A56B', '#C98A3E']} />
      </View>
    </View>
  );
}
