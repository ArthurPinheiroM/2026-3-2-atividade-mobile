import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

interface AvatarProps {
  initials: string;
  size?: number;
  variant?: 'teal' | 'charcoal' | 'black' | 'inverted';
}

export function Avatar({ initials, size = 40, variant = 'teal' }: AvatarProps) {
  const backgroundColor =
    variant === 'inverted'
      ? Palette.white
      : variant === 'charcoal'
        ? Palette.charcoal
        : variant === 'black'
          ? Palette.black
          : Palette.teal;

  const textColor = variant === 'inverted' ? Palette.teal : Palette.white;

  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
          borderColor: variant === 'inverted' ? Palette.teal : Palette.whiteSoft,
        },
      ]}>
      <Text style={[styles.text, { fontSize: Math.max(11, Math.round(size * 0.36)), color: textColor }]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
