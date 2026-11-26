import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/diatinf/Avatar';
import { Palette, Spacing } from '@/constants/theme';
import { StatEntry, useFeed } from '@/context/feed-context';

interface SocialStatsPanelProps {
  compact?: boolean;
}

function StatsSection({
  title,
  entries,
  showCounts,
}: {
  title: string;
  entries: StatEntry[];
  showCounts: boolean;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.list}>
        {entries.map((entry, idx) => (
          <View
            key={entry.user.id}
            style={[styles.row, idx < entries.length - 1 && styles.rowDivider]}>
            <View style={styles.userLeft}>
              <Avatar
                initials={entry.user.initials}
                size={34}
                variant={idx === 0 ? 'teal' : 'charcoal'}
              />
              <View style={styles.userText}>
                <Text style={styles.userName}>{entry.user.name}</Text>
                <Text style={styles.userHandle}>{entry.user.handle}</Text>
              </View>
            </View>
            {showCounts && (
              <View style={styles.countBadge}>
                <Ionicons name="chatbox-outline" size={14} color={Palette.teal} />
                <Text style={styles.countText}>{entry.count}</Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

export function SocialStatsPanel({ compact = false }: SocialStatsPanelProps) {
  const {
    whoYouCommentMost,
    whoCommentsYouMost,
    totalCommentsGiven,
    totalCommentsReceived,
    myPosts,
  } = useFeed();

  return (
    <View style={styles.container}>
      {!compact && (
        <View style={styles.summaryGrid}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{myPosts.length}</Text>
            <Text style={styles.metricLabel}>Seus Posts</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{totalCommentsGiven}</Text>
            <Text style={styles.metricLabel}>Comentários Feitos</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{totalCommentsReceived}</Text>
            <Text style={styles.metricLabel}>Recebidos</Text>
          </View>
        </View>
      )}

      <StatsSection
        title="Quem você mais comenta"
        entries={compact ? whoYouCommentMost.slice(0, 4) : whoYouCommentMost}
        showCounts
      />

      <StatsSection
        title="Quem mais te comenta"
        entries={compact ? whoCommentsYouMost.slice(0, 3) : whoCommentsYouMost}
        showCounts={!compact}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Palette.teal,
    borderRadius: 12,
    padding: Spacing.three,
    alignItems: 'center',
    gap: 2,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.white,
  },
  metricLabel: {
    fontSize: 12,
    color: Palette.whiteMuted,
    textAlign: 'center',
  },
  section: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Palette.black,
    marginBottom: 4,
  },
  list: {
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.charcoalBorder,
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    flex: 1,
  },
  userText: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: Palette.black,
  },
  userHandle: {
    fontSize: 12,
    color: Palette.charcoal,
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.tealTint,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  countText: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.black,
  },
});
