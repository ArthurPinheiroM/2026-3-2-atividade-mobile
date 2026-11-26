import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PostCard } from '@/components/diatinf/PostCard';
import { PostComposer } from '@/components/diatinf/PostComposer';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';

export default function HomeScreen() {
  const { currentUser, filteredPosts } = useFeed();

  return (
    <View style={styles.container}>
      {/* Cartão de Boas-Vindas substituindo "Welcome to Expo" pelo nome do aluno */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeBadge}>DIATINF X • INFOWEB</Text>
        <Text style={styles.welcomeTitle}>{currentUser.name}</Text>
        <Text style={styles.welcomeSubtitle}>
          Programação Orientada a Serviços • Aplicação Mobile &amp; Web Responsiva
        </Text>
      </View>

      <PostComposer />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Feed Global</Text>
        <Text style={styles.sectionCount}>{filteredPosts.length} publicações</Text>
      </View>

      {filteredPosts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Nenhuma publicação encontrada</Text>
          <Text style={styles.emptySubtitle}>
            Tente limpar os filtros de pesquisa ou publique uma nova mensagem acima.
          </Text>
        </View>
      ) : (
        <View style={styles.feedList}>
          {filteredPosts.map((post) => (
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
  welcomeCard: {
    backgroundColor: Palette.teal,
    borderRadius: 14,
    padding: Spacing.three,
    gap: 4,
    borderWidth: 1,
    borderColor: Palette.black,
  },
  welcomeBadge: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: Palette.whiteMuted,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.white,
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: Palette.whiteMuted,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.black,
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.charcoal,
  },
  feedList: {
    gap: Spacing.three,
  },
  emptyCard: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.one,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.black,
  },
  emptySubtitle: {
    fontSize: 13,
    color: Palette.charcoal,
    textAlign: 'center',
  },
});
