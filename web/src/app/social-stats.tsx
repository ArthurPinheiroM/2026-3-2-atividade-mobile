import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { SocialStatsPanel } from '@/components/diatinf/SocialStatsPanel';
import { Palette, Spacing } from '@/constants/theme';

export default function SocialStatsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Social Stats</Text>
        <Text style={styles.subtitle}>
          Acompanhe as interações e comentários da sua rede na DIATINF.
        </Text>
      </View>

      <SocialStatsPanel />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  header: {
    gap: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.black,
  },
  subtitle: {
    fontSize: 13,
    color: Palette.charcoal,
  },
});
