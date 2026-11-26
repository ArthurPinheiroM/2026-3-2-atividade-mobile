import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Avatar } from '@/components/diatinf/Avatar';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';
import { Post } from '@/data/mock-feed';

interface PostCardProps {
  post: Post;
}

function renderFormattedContent(content: string, onHashtagPress: (tag: string) => void) {
  const parts = content.split(/(#[a-zA-Z0-9_À-ÿ]+)/g);
  return (
    <Text style={styles.bodyText}>
      {parts.map((part, index) => {
        if (part.startsWith('#')) {
          return (
            <Text key={`${part}-${index}`} style={styles.hashtag} onPress={() => onHashtagPress(part)}>
              {part}
            </Text>
          );
        }
        return <Text key={`text-${index}`}>{part}</Text>;
      })}
    </Text>
  );
}

export function PostCard({ post }: PostCardProps) {
  const { addComment, ratePost, selectedHashtag, setSelectedHashtag } = useFeed();
  const [commentText, setCommentText] = useState('');
  const [showRatingPicker, setShowRatingPicker] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);

  const avgRating =
    post.ratings.length > 0
      ? (post.ratings.reduce((sum, r) => sum + r, 0) / post.ratings.length).toFixed(1)
      : '0.0';

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
    setShowAllComments(true);
  };

  const handleHashtagPress = (tag: string) => {
    setSelectedHashtag(selectedHashtag?.toLowerCase() === tag.toLowerCase() ? null : tag);
  };

  const visibleComments = showAllComments ? post.comments : post.comments.slice(0, 1);

  return (
    <View style={styles.card}>
      {/* Cabeçalho do Post */}
      <View style={styles.header}>
        <Avatar
          initials={post.author.initials}
          size={42}
          variant={post.author.id === 'arthur' ? 'teal' : 'charcoal'}
        />
        <View style={styles.authorInfo}>
          <View style={styles.authorRow}>
            <Text style={styles.authorName}>{post.author.name}</Text>
            <Text style={styles.timestamp}>{post.createdAt}</Text>
          </View>
          <Text style={styles.authorHandle}>{post.author.handle}</Text>
        </View>
      </View>

      {/* Conteúdo */}
      <View style={styles.contentWrap}>
        {renderFormattedContent(post.content, handleHashtagPress)}
      </View>

      {/* Ações: Comentar (N) e Avaliar (★) */}
      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => setShowAllComments((prev) => !prev)}
          style={({ pressed }) => [styles.commentBtn, pressed && styles.pressed]}>
          <Ionicons name="chatbubble-outline" size={15} color={Palette.white} />
          <Text style={styles.commentBtnText}>Comentar ({post.comments.length})</Text>
        </Pressable>

        <Pressable
          onPress={() => setShowRatingPicker((prev) => !prev)}
          style={({ pressed }) => [
            styles.rateBtn,
            showRatingPicker && styles.rateBtnActive,
            pressed && styles.pressed,
          ]}>
          <Ionicons name="star" size={15} color={Palette.teal} />
          <Text style={styles.rateBtnText}>Avaliar ({avgRating} ★)</Text>
        </Pressable>
      </View>

      {/* Popover interativo de Avaliação */}
      {showRatingPicker && (
        <View style={styles.ratingBox}>
          <Text style={styles.ratingTitle}>Avaliar publicação ({avgRating} ★)</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => {
              const active = (post.userRating ?? 0) >= star;
              return (
                <Pressable
                  key={star}
                  onPress={() => {
                    ratePost(post.id, star);
                    setShowRatingPicker(false);
                  }}
                  style={({ pressed }) => [styles.starItem, pressed && styles.pressed]}
                  accessibilityLabel={`Avaliar com ${star} estrelas`}>
                  <Ionicons
                    name={active ? 'star' : 'star-outline'}
                    size={22}
                    color={active ? Palette.teal : Palette.charcoalMuted}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      {/* Input inline de comentário */}
      <View style={styles.commentInputRow}>
        <Ionicons name="chatbox-ellipses-outline" size={16} color={Palette.charcoal} />
        <TextInput
          value={commentText}
          onChangeText={setCommentText}
          placeholder="Escreva um comentário..."
          placeholderTextColor={Palette.charcoalMuted}
          style={styles.commentInput}
          onSubmitEditing={handleSendComment}
          returnKeyType="send"
        />
        <Pressable
          onPress={handleSendComment}
          style={({ pressed }) => [
            styles.publishBtn,
            !commentText.trim() && styles.publishBtnDisabled,
            pressed && styles.pressed,
          ]}>
          <Text style={styles.publishBtnText}>Publicar</Text>
          <Ionicons name="send" size={13} color={Palette.white} />
        </Pressable>
      </View>

      {/* Lista de comentários */}
      {visibleComments.length > 0 && (
        <View style={styles.commentsList}>
          {visibleComments.map((comment) => (
            <View key={comment.id} style={styles.commentItem}>
              <Avatar
                initials={comment.author.initials}
                size={28}
                variant={comment.author.id === 'arthur' ? 'teal' : 'black'}
              />
              <View style={styles.commentBubble}>
                <Text style={styles.commentMeta}>
                  <Text style={styles.commentAuthor}>{comment.author.name}</Text>{' '}
                  <Text style={styles.commentHandle}>{comment.author.handle}</Text>
                </Text>
                <Text style={styles.commentText}>{comment.text}</Text>
              </View>
            </View>
          ))}

          {post.comments.length > 1 && (
            <Pressable onPress={() => setShowAllComments((prev) => !prev)}>
              <Text style={styles.toggleComments}>
                {showAllComments
                  ? 'Ocultar comentários'
                  : `Ver todos os ${post.comments.length} comentários`}
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.three,
    gap: Spacing.two + 4,
    shadowColor: Palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
  },
  authorInfo: {
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  authorName: {
    fontSize: 15,
    fontWeight: '700',
    color: Palette.black,
    flexShrink: 1,
  },
  timestamp: {
    fontSize: 12,
    color: Palette.charcoalMuted,
    fontWeight: '500',
  },
  authorHandle: {
    fontSize: 13,
    color: Palette.charcoal,
  },
  contentWrap: {
    paddingVertical: 2,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: Palette.black,
  },
  hashtag: {
    color: Palette.teal,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  commentBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.teal,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  commentBtnText: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '600',
  },
  rateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.tealTint,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  rateBtnActive: {
    backgroundColor: Palette.tealSoft,
    borderColor: Palette.teal,
  },
  rateBtnText: {
    color: Palette.black,
    fontSize: 13,
    fontWeight: '600',
  },
  ratingBox: {
    backgroundColor: Palette.tealTint,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    borderRadius: 10,
    padding: Spacing.two + 2,
    alignItems: 'center',
    gap: Spacing.two,
  },
  ratingTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.black,
  },
  starsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  starItem: {
    padding: 4,
    borderRadius: 6,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
  },
  commentInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: Palette.white,
  },
  commentInput: {
    flex: 1,
    fontSize: 13,
    color: Palette.black,
    paddingVertical: 4,
  },
  publishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.teal,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 7,
  },
  publishBtnDisabled: {
    backgroundColor: Palette.charcoal,
    opacity: 0.45,
  },
  publishBtnText: {
    color: Palette.white,
    fontSize: 12,
    fontWeight: '600',
  },
  commentsList: {
    gap: Spacing.two,
    paddingTop: Spacing.one,
    borderTopWidth: 1,
    borderTopColor: Palette.charcoalBorder,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  commentBubble: {
    flex: 1,
    backgroundColor: Palette.tealTint,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 2,
  },
  commentMeta: {
    fontSize: 12,
  },
  commentAuthor: {
    fontWeight: '700',
    color: Palette.black,
  },
  commentHandle: {
    color: Palette.charcoal,
  },
  commentText: {
    fontSize: 13,
    lineHeight: 18,
    color: Palette.black,
  },
  toggleComments: {
    fontSize: 12,
    fontWeight: '700',
    color: Palette.teal,
    paddingLeft: 36,
  },
  pressed: {
    opacity: 0.78,
  },
});
