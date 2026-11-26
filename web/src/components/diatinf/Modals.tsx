import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/diatinf/Avatar';
import { PostComposer } from '@/components/diatinf/PostComposer';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';

const PALETTE_SWATCHES = [
  { hex: '#ffffff', label: 'Branco' },
  { hex: '#00383f', label: 'DIATINF Teal' },
  { hex: '#323232', label: 'Grafite' },
  { hex: '#000000', label: 'Preto' },
];

export function NewPostModal() {
  const { isComposerOpen, setIsComposerOpen } = useFeed();

  return (
    <Modal
      visible={isComposerOpen}
      transparent
      animationType="fade"
      onRequestClose={() => setIsComposerOpen(false)}>
      <View style={styles.backdrop}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Nova Publicação</Text>
            <Pressable
              onPress={() => setIsComposerOpen(false)}
              style={styles.closeBtn}
              accessibilityLabel="Fechar">
              <Ionicons name="close" size={20} color={Palette.white} />
            </Pressable>
          </View>
          <View style={styles.modalBody}>
            <PostComposer onSubmitted={() => setIsComposerOpen(false)} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export function MenuModal() {
  const { isMenuOpen, setIsMenuOpen, currentUser, posts, myPosts } = useFeed();

  return (
    <Modal
      visible={isMenuOpen}
      transparent
      animationType="fade"
      onRequestClose={() => setIsMenuOpen(false)}>
      <View style={styles.backdrop}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Diatinf X • Perfil & Sistema</Text>
            <Pressable
              onPress={() => setIsMenuOpen(false)}
              style={styles.closeBtn}
              accessibilityLabel="Fechar menu">
              <Ionicons name="close" size={20} color={Palette.white} />
            </Pressable>
          </View>

          <View style={styles.modalBody}>
            <View style={styles.profileRow}>
              <Avatar initials={currentUser.initials} size={52} variant="teal" />
              <View style={styles.profileText}>
                <Text style={styles.profileName}>{currentUser.name}</Text>
                <Text style={styles.profileHandle}>{currentUser.handle}</Text>
                <Text style={styles.profileRole}>{currentUser.role}</Text>
              </View>
            </View>

            <View style={styles.statsBar}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{posts.length}</Text>
                <Text style={styles.statLabel}>Posts no Feed</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{myPosts.length}</Text>
                <Text style={styles.statLabel}>Meus Posts</Text>
              </View>
            </View>

            <View style={styles.paletteSection}>
              <Text style={styles.paletteTitle}>Paleta de Cores Aplicada</Text>
              <View style={styles.swatchGrid}>
                {PALETTE_SWATCHES.map((swatch) => (
                  <View key={swatch.hex} style={styles.swatchItem}>
                    <View style={[styles.swatchBox, { backgroundColor: swatch.hex }]} />
                    <Text style={styles.swatchHex}>{swatch.hex}</Text>
                    <Text style={styles.swatchLabel}>{swatch.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Palette.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.three,
  },
  modalCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: Palette.white,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Palette.teal,
  },
  modalHeader: {
    backgroundColor: Palette.teal,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: Palette.white,
    fontSize: 16,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  modalBody: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  profileText: {
    flex: 1,
    gap: 2,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '800',
    color: Palette.black,
  },
  profileHandle: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.teal,
  },
  profileRole: {
    fontSize: 12,
    color: Palette.charcoal,
  },
  statsBar: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  statBox: {
    flex: 1,
    backgroundColor: Palette.tealTint,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    borderRadius: 10,
    padding: Spacing.two + 2,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: Palette.black,
  },
  statLabel: {
    fontSize: 12,
    color: Palette.charcoal,
  },
  paletteSection: {
    gap: Spacing.two,
  },
  paletteTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.black,
  },
  swatchGrid: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  swatchItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
  },
  swatchBox: {
    width: '100%',
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
  },
  swatchHex: {
    fontSize: 11,
    fontWeight: '700',
    color: Palette.black,
  },
  swatchLabel: {
    fontSize: 10,
    color: Palette.charcoal,
    textAlign: 'center',
  },
});
