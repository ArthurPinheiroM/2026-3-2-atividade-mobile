import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Avatar } from '@/components/diatinf/Avatar';
import { Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';

interface PostComposerProps {
  onSubmitted?: () => void;
  placeholder?: string;
}

export function PostComposer({
  onSubmitted,
  placeholder = 'Compartilhe uma ideia no Diatinf X... (use #hashtags)',
}: PostComposerProps) {
  const { currentUser, addPost } = useFeed();
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    addPost(content);
    setContent('');
    onSubmitted?.();
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Avatar initials={currentUser.initials} size={40} variant="teal" />
        <View style={styles.inputWrap}>
          <Text style={styles.authorLabel}>{currentUser.name}</Text>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder={placeholder}
            placeholderTextColor={Palette.charcoalMuted}
            multiline
            numberOfLines={3}
            style={styles.input}
          />
        </View>
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.hint}>{content.length}/280 caracteres</Text>
        <Pressable
          onPress={handleSubmit}
          disabled={!content.trim()}
          style={({ pressed }) => [
            styles.submitBtn,
            !content.trim() && styles.submitBtnDisabled,
            pressed && styles.pressed,
          ]}>
          <Ionicons name="add-circle-outline" size={16} color={Palette.white} />
          <Text style={styles.submitText}>Publicar Post</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two + 2,
  },
  inputWrap: {
    flex: 1,
    gap: 4,
  },
  authorLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Palette.teal,
  },
  input: {
    fontSize: 15,
    color: Palette.black,
    minHeight: 58,
    textAlignVertical: 'top',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    backgroundColor: Palette.tealTint,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hint: {
    fontSize: 12,
    color: Palette.charcoal,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.teal,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  submitBtnDisabled: {
    backgroundColor: Palette.charcoal,
    opacity: 0.45,
  },
  submitText: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
