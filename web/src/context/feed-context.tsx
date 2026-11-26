import React, { createContext, useContext, useMemo, useState } from 'react';

import {
  COMMUNITY_USERS,
  CURRENT_USER,
  INITIAL_POSTS,
  Post,
  UserProfile,
} from '@/data/mock-feed';

export interface StatEntry {
  user: UserProfile;
  count: number;
}

interface FeedContextValue {
  currentUser: UserProfile;
  posts: Post[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedHashtag: string | null;
  setSelectedHashtag: (tag: string | null) => void;
  isSearchVisible: boolean;
  setIsSearchVisible: (visible: boolean) => void;
  isComposerOpen: boolean;
  setIsComposerOpen: (open: boolean) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  addPost: (content: string) => void;
  addComment: (postId: string, text: string) => void;
  ratePost: (postId: string, stars: number) => void;
  filteredPosts: Post[];
  myPosts: Post[];
  whoYouCommentMost: StatEntry[];
  whoCommentsYouMost: StatEntry[];
  totalCommentsGiven: number;
  totalCommentsReceived: number;
}

const FeedContext = createContext<FeedContextValue | undefined>(undefined);

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHashtag, setSelectedHashtag] = useState<string | null>(null);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addPost = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: CURRENT_USER,
      content: trimmed,
      createdAt: 'agora',
      ratings: [],
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const addComment = (postId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `comment-${Date.now()}`,
              author: CURRENT_USER,
              text: trimmed,
              createdAt: 'agora',
            },
          ],
        };
      }),
    );
  };

  const ratePost = (postId: string, stars: number) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const previousRating = post.userRating;
        const nextRatings =
          previousRating !== undefined
            ? [...post.ratings.slice(0, -1), stars]
            : [...post.ratings, stars];
        return {
          ...post,
          ratings: nextRatings,
          userRating: stars,
        };
      }),
    );
  };

  const filteredPosts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesHashtag =
        !selectedHashtag || post.content.toLowerCase().includes(selectedHashtag.toLowerCase());
      if (!matchesHashtag) return false;

      if (!normalizedQuery) return true;
      return (
        post.content.toLowerCase().includes(normalizedQuery) ||
        post.author.name.toLowerCase().includes(normalizedQuery) ||
        post.author.handle.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [posts, searchQuery, selectedHashtag]);

  const myPosts = useMemo(
    () => filteredPosts.filter((post) => post.author.id === CURRENT_USER.id),
    [filteredPosts],
  );

  const { whoYouCommentMost, whoCommentsYouMost, totalCommentsGiven, totalCommentsReceived } =
    useMemo(() => {
      const otherUsers = Object.values(COMMUNITY_USERS).filter((u) => u.id !== CURRENT_USER.id);
      const givenMap = new Map<string, number>();
      const receivedMap = new Map<string, number>();

      otherUsers.forEach((u) => {
        givenMap.set(u.id, 0);
        receivedMap.set(u.id, 0);
      });

      let givenTotal = 0;
      let receivedTotal = 0;

      for (const post of posts) {
        if (post.author.id !== CURRENT_USER.id) {
          const myCommentsOnPost = post.comments.filter((c) => c.author.id === CURRENT_USER.id);
          if (myCommentsOnPost.length > 0) {
            givenMap.set(
              post.author.id,
              (givenMap.get(post.author.id) ?? 0) + myCommentsOnPost.length,
            );
            givenTotal += myCommentsOnPost.length;
          }
        } else {
          for (const comment of post.comments) {
            if (comment.author.id !== CURRENT_USER.id) {
              receivedMap.set(
                comment.author.id,
                (receivedMap.get(comment.author.id) ?? 0) + 1,
              );
              receivedTotal += 1;
            }
          }
        }
      }

      const sortEntries = (map: Map<string, number>): StatEntry[] =>
        otherUsers
          .map((user) => ({ user, count: map.get(user.id) ?? 0 }))
          .sort((a, b) => b.count - a.count);

      return {
        whoYouCommentMost: sortEntries(givenMap),
        whoCommentsYouMost: sortEntries(receivedMap),
        totalCommentsGiven: givenTotal,
        totalCommentsReceived: receivedTotal,
      };
    }, [posts]);

  const value: FeedContextValue = {
    currentUser: CURRENT_USER,
    posts,
    searchQuery,
    setSearchQuery,
    selectedHashtag,
    setSelectedHashtag,
    isSearchVisible,
    setIsSearchVisible,
    isComposerOpen,
    setIsComposerOpen,
    isMenuOpen,
    setIsMenuOpen,
    addPost,
    addComment,
    ratePost,
    filteredPosts,
    myPosts,
    whoYouCommentMost,
    whoCommentsYouMost,
    totalCommentsGiven,
    totalCommentsReceived,
  };

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const ctx = useContext(FeedContext);
  if (!ctx) {
    throw new Error('useFeed must be used inside FeedProvider');
  }
  return ctx;
}
