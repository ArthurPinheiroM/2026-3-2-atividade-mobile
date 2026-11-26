import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PostCard } from '@/components/diatinf/PostCard';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';
import { TRENDING_HASHTAGS } from '@/data/mock-feed';

export default function GlobalFeedScreen() {
  const { filteredPosts, selectedHashtag, setSelectedHashtag } = useFeed();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Feed Global</Text>
        <Text style={styles.count}>{filteredPosts.length} posts</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagsRow}>
        {TRENDING_HASHTAGS.map((tag) => {
          const active = selectedHashtag?.toLowerCase() === tag.toLowerCase();
          return (
            <Pressable
              key={tag}
              onPress={() => setSelectedHashtag(active ? null : tag)}
              style={[styles.tagChip, active && styles.tagChipActive]}>
              <Text style={[styles.tagText, active && styles.tagTextActive]}>{tag}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.list}>
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.black,
  },
  count: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.charcoal,
  },
  tagsRow: {
    gap: Spacing.two,
    paddingVertical: 2,
  },
  tagChip: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagChipActive: {
    backgroundColor: Palette.teal,
    borderColor: Palette.teal,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.teal,
  },
  tagTextActive: {
    color: Palette.white,
  },
  list: {
    gap: Spacing.three,
  },
});
