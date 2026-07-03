import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

export function PhotoPicker({
  uri,
  onChange,
  label = 'Agregar foto',
}: {
  uri?: string;
  onChange: (uri: string | undefined) => void;
  label?: string;
}) {
  const { colors } = useTheme();

  const pick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: true,
    });
    if (!result.canceled && result.assets[0]) {
      onChange(result.assets[0].uri);
    }
  };

  if (uri) {
    return (
      <AnimatedPressable onPress={pick}>
        <View style={{ borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.md }}>
          <Image source={{ uri }} style={{ width: '100%', height: 180 }} contentFit="cover" />
          <AnimatedPressable
            onPress={() => onChange(undefined)}
            style={{ position: 'absolute', top: 8, right: 8 }}
          >
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: 'rgba(0,0,0,0.5)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="close" size={16} color="#fff" />
            </View>
          </AnimatedPressable>
        </View>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable onPress={pick}>
      <View
        style={{
          borderRadius: radius.md,
          borderWidth: 1.5,
          borderColor: colors.border,
          borderStyle: 'dashed',
          paddingVertical: spacing.lg,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          marginBottom: spacing.md,
        }}
      >
        <Ionicons name="camera-outline" size={22} color={colors.textSecondary} />
        <Text style={{ fontFamily: fontFamily.medium, fontSize: 13, color: colors.textSecondary }}>
          {label}
        </Text>
      </View>
    </AnimatedPressable>
  );
}
