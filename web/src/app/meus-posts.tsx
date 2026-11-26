import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/diatinf/Avatar';
import { PostCard } from '@/components/diatinf/PostCard';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';

export default function MeusPostsScreen() {
  const { currentUser, myPosts, setIsComposerOpen } = useFeed();

  return (
    <View style={styles.container}>
      <View style={styles.profileBanner}>
        <View style={styles.profileTop}>
          <Avatar initials={currentUser.initials} size={52} variant="inverted" />
          <View style={styles.profileMeta}>
            <Text style={styles.profileName}>{currentUser.name}</Text>
            <Text style={styles.profileHandle}>{currentUser.handle}</Text>
            <Text style={styles.profileRole}>{currentUser.role}</Text>
          </View>
        </View>

        <View style={styles.bannerFooter}>
          <Text style={styles.postCount}>{myPosts.length} publicações próprias</Text>
          <Pressable
            onPress={() => setIsComposerOpen(true)}
            style={({ pressed }) => [styles.newBtn, pressed && styles.pressed]}>
            <Ionicons name="add" size={16} color={Palette.teal} />
            <Text style={styles.newBtnText}>Novo Post</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Meus Posts</Text>

      {myPosts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Você ainda não possui publicações neste filtro.</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {myPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  profileBanner: {
    backgroundColor: Palette.teal,
    borderRadius: 14,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  profileMeta: {
    flex: 1,
    gap: 2,
  },
  profileName: {
    fontSize: 19,
    fontWeight: '800',
    color: Palette.white,
  },
  profileHandle: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.whiteMuted,
  },
  profileRole: {
    fontSize: 12,
    color: Palette.whiteMuted,
  },
  bannerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Palette.whiteSoft,
    paddingTop: Spacing.two,
  },
  postCount: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '600',
  },
  newBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  newBtnText: {
    color: Palette.teal,
    fontSize: 13,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.black,
  },
  list: {
    gap: Spacing.three,
  },
  emptyCard: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.four,
    alignItems: 'center',
  },
  emptyText: {
    color: Palette.charcoal,
    fontSize: 14,
  },
  pressed: {
    opacity: 0.8,
  },
});
