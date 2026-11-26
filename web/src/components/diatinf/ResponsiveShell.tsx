import { Ionicons } from '@expo/vector-icons';
import { Href, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/diatinf/Avatar';
import { MenuModal, NewPostModal } from '@/components/diatinf/Modals';
import { SocialStatsPanel } from '@/components/diatinf/SocialStatsPanel';
import { Breakpoints, MaxContentWidth, Palette, Spacing } from '@/constants/theme';
import { useFeed } from '@/context/feed-context';
import { TRENDING_HASHTAGS } from '@/data/mock-feed';

interface NavItem {
  label: string;
  href: Href;
  path: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', path: '/', icon: 'home-outline', activeIcon: 'home' },
  {
    label: 'Global Feed',
    href: '/global-feed',
    path: '/global-feed',
    icon: 'globe-outline',
    activeIcon: 'globe',
  },
  {
    label: 'Meus Posts',
    href: '/meus-posts',
    path: '/meus-posts',
    icon: 'person-outline',
    activeIcon: 'person',
  },
  {
    label: 'Social Stats',
    href: '/social-stats',
    path: '/social-stats',
    icon: 'people-outline',
    activeIcon: 'people',
  },
];

export function ResponsiveShell({ children }: { children: React.ReactNode }) {
  const { width: windowWidth } = useWindowDimensions();
  const [hasMounted, setHasMounted] = useState(Platform.OS !== 'web');
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentUser,
    searchQuery,
    setSearchQuery,
    selectedHashtag,
    setSelectedHashtag,
    isSearchVisible,
    setIsSearchVisible,
    setIsComposerOpen,
    setIsMenuOpen,
  } = useFeed();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Garante árvore idêntica entre SSR e hidratação inicial no navegador
  const effectiveWidth = hasMounted ? windowWidth : 0;
  const isTabletOrDesktop = effectiveWidth >= Breakpoints.tablet;
  const isDesktop = effectiveWidth >= Breakpoints.desktop;

  const isRouteActive = (itemPath: string) => {
    if (itemPath === '/') return pathname === '/' || pathname === '/index';
    return pathname === itemPath;
  };

  return (
    <SafeAreaView
      style={[styles.root, !isTabletOrDesktop && styles.rootMobile]}
      edges={['top']}>
      {/* HEADER MOBILE (visível em telas menores que 768px) */}
      {!isTabletOrDesktop && (
        <View style={styles.mobileHeader}>
          <Text style={styles.brandTitle}>Diatinf X</Text>
          <View style={styles.mobileHeaderRow}>
            <View style={styles.mobileUserWrap}>
              <Avatar initials={currentUser.initials} size={36} variant="inverted" />
              <View style={styles.mobileUserText}>
                <Text style={styles.mobileUserName} numberOfLines={1}>
                  {currentUser.name}
                </Text>
                <Text style={styles.mobileUserHandle}>{currentUser.handle}</Text>
              </View>
            </View>

            <View style={styles.headerActions}>
              <Pressable
                onPress={() => setIsSearchVisible(!isSearchVisible)}
                style={({ pressed }) => [styles.headerIconBtn, pressed && styles.pressed]}
                accessibilityLabel="Pesquisar">
                <Ionicons name="search" size={18} color={Palette.white} />
              </Pressable>
              <Pressable
                onPress={() => setIsComposerOpen(true)}
                style={({ pressed }) => [styles.headerIconBtnPrimary, pressed && styles.pressed]}
                accessibilityLabel="Nova publicação">
                <Ionicons name="add" size={20} color={Palette.teal} />
              </Pressable>
              <Pressable
                onPress={() => setIsMenuOpen(true)}
                style={({ pressed }) => [styles.headerIconBtn, pressed && styles.pressed]}
                accessibilityLabel="Menu">
                <Ionicons name="menu" size={20} color={Palette.white} />
              </Pressable>
            </View>
          </View>

          {(isSearchVisible || searchQuery.length > 0) && (
            <View style={styles.mobileSearchWrap}>
              <Ionicons name="search" size={16} color={Palette.charcoal} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Buscar posts, pessoas ou #hashtags..."
                placeholderTextColor={Palette.charcoalMuted}
                style={styles.searchInput}
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={17} color={Palette.charcoal} />
                </Pressable>
              )}
            </View>
          )}
        </View>
      )}

      {/* CORPO PRINCIPAL RESPONSIVO */}
      <View style={styles.bodyOuter}>
        <View style={styles.bodyTintLayer}>
          <View style={[styles.bodyGrid, isTabletOrDesktop && styles.bodyGridWide]}>
          {/* SIDEBAR ESQUERDA (Tablet e Computador >= 768px) */}
          {isTabletOrDesktop && (
            <View style={styles.leftSidebar}>
              <View style={styles.desktopBrandCard}>
                <Text style={styles.desktopBrandTitle}>Diatinf X</Text>
                <Text style={styles.desktopBrandSub}>Infoweb • DIATINF / IFRN</Text>
              </View>

              <Pressable
                onPress={() => setIsMenuOpen(true)}
                style={({ pressed }) => [styles.desktopProfileCard, pressed && styles.pressed]}>
                <Avatar initials={currentUser.initials} size={44} variant="teal" />
                <View style={styles.desktopProfileInfo}>
                  <Text style={styles.desktopProfileName} numberOfLines={2}>
                    {currentUser.name}
                  </Text>
                  <Text style={styles.desktopProfileHandle}>{currentUser.handle}</Text>
                </View>
              </Pressable>

              <View style={styles.sidebarNav}>
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(item.path);
                  return (
                    <Pressable
                      key={item.path}
                      onPress={() => router.push(item.href)}
                      style={({ pressed }) => [
                        styles.sidebarNavItem,
                        active && styles.sidebarNavItemActive,
                        pressed && styles.pressed,
                      ]}>
                      <Ionicons
                        name={active ? item.activeIcon : item.icon}
                        size={20}
                        color={active ? Palette.white : Palette.black}
                      />
                      <Text
                        style={[
                          styles.sidebarNavLabel,
                          active && styles.sidebarNavLabelActive,
                        ]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={() => setIsComposerOpen(true)}
                style={({ pressed }) => [styles.newPostDesktopBtn, pressed && styles.pressed]}>
                <Ionicons name="add-circle" size={20} color={Palette.white} />
                <Text style={styles.newPostDesktopText}>Novo Post</Text>
              </Pressable>
            </View>
          )}

          {/* COLUNA CENTRAL DE CONTEÚDO */}
          <ScrollView
            style={styles.centerScroll}
            contentContainerStyle={[
              styles.centerContent,
              isTabletOrDesktop && styles.centerContentWide,
            ]}
            showsVerticalScrollIndicator={false}>
            {isTabletOrDesktop && (
              <View style={styles.desktopSearchBar}>
                <Ionicons name="search" size={18} color={Palette.charcoal} />
                <TextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Pesquisar no Diatinf X (autor, texto ou #hashtag)..."
                  placeholderTextColor={Palette.charcoalMuted}
                  style={styles.searchInput}
                />
                {searchQuery.length > 0 && (
                  <Pressable onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={18} color={Palette.charcoal} />
                  </Pressable>
                )}
              </View>
            )}

            {selectedHashtag && (
              <View style={styles.filterBanner}>
                <Text style={styles.filterText}>
                  Filtrando por <Text style={styles.filterTag}>{selectedHashtag}</Text>
                </Text>
                <Pressable onPress={() => setSelectedHashtag(null)} style={styles.clearFilterBtn}>
                  <Text style={styles.clearFilterText}>Limpar</Text>
                </Pressable>
              </View>
            )}

            {children}
          </ScrollView>

          {/* SIDEBAR DIREITA (Computador >= 1080px) */}
          {isDesktop && (
            <ScrollView style={styles.rightSidebar} showsVerticalScrollIndicator={false}>
              <View style={styles.rightSidebarInner}>
                <View style={styles.trendingCard}>
                  <Text style={styles.trendingTitle}>Tópicos da DIATINF</Text>
                  <View style={styles.trendingWrap}>
                    {TRENDING_HASHTAGS.map((tag) => {
                      const active = selectedHashtag?.toLowerCase() === tag.toLowerCase();
                      return (
                        <Pressable
                          key={tag}
                          onPress={() => setSelectedHashtag(active ? null : tag)}
                          style={[styles.tagChip, active && styles.tagChipActive]}>
                          <Text style={[styles.tagChipText, active && styles.tagChipTextActive]}>
                            {tag}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <SocialStatsPanel compact />
              </View>
            </ScrollView>
          )}
        </View>
        </View>
      </View>

      {/* TAB BAR INFERIOR MOBILE (visível em telas menores que 768px) */}
      {!isTabletOrDesktop && (
        <SafeAreaView edges={['bottom']} style={styles.bottomSafeArea}>
          <View style={styles.bottomBar}>
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Pressable
                  key={item.path}
                  onPress={() => router.push(item.href)}
                  style={({ pressed }) => [
                    styles.bottomTab,
                    active && styles.bottomTabActive,
                    pressed && styles.pressed,
                  ]}>
                  <Ionicons
                    name={active ? item.activeIcon : item.icon}
                    size={20}
                    color={active ? Palette.white : Palette.whiteMuted}
                  />
                  <Text
                    style={[styles.bottomTabLabel, active && styles.bottomTabLabelActive]}
                    numberOfLines={1}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </SafeAreaView>
      )}

      <NewPostModal />
      <MenuModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Palette.tealTint,
  },
  rootMobile: {
    backgroundColor: Palette.teal,
  },
  mobileHeader: {
    backgroundColor: Palette.teal,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two + 4,
    gap: Spacing.two,
    borderBottomWidth: 2,
    borderBottomColor: Palette.black,
  },
  brandTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: Palette.white,
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  mobileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  mobileUserWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    flex: 1,
  },
  mobileUserText: {
    flex: 1,
  },
  mobileUserName: {
    fontSize: 14,
    fontWeight: '700',
    color: Palette.white,
  },
  mobileUserHandle: {
    fontSize: 12,
    color: Palette.whiteMuted,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: Palette.whiteSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIconBtnPrimary: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileSearchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.white,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Palette.black,
    paddingVertical: 4,
  },
  bodyOuter: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  bodyTintLayer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    backgroundColor: Palette.tealTint,
  },
  bodyGrid: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  bodyGridWide: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    gap: Spacing.three,
  },
  leftSidebar: {
    width: 248,
    gap: Spacing.three,
  },
  desktopBrandCard: {
    backgroundColor: Palette.teal,
    borderRadius: 14,
    padding: Spacing.three,
    gap: 2,
  },
  desktopBrandTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Palette.white,
    letterSpacing: 0.4,
  },
  desktopBrandSub: {
    fontSize: 12,
    color: Palette.whiteMuted,
  },
  desktopProfileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.two + 4,
  },
  desktopProfileInfo: {
    flex: 1,
  },
  desktopProfileName: {
    fontSize: 14,
    fontWeight: '800',
    color: Palette.black,
  },
  desktopProfileHandle: {
    fontSize: 12,
    color: Palette.charcoal,
  },
  sidebarNav: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.two,
    gap: 4,
  },
  sidebarNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 10,
  },
  sidebarNavItemActive: {
    backgroundColor: Palette.teal,
  },
  sidebarNavLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.black,
  },
  sidebarNavLabelActive: {
    color: Palette.white,
    fontWeight: '700',
  },
  newPostDesktopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Palette.teal,
    paddingVertical: 13,
    borderRadius: 12,
  },
  newPostDesktopText: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '700',
  },
  centerScroll: {
    flex: 1,
  },
  centerContent: {
    padding: Spacing.three,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  centerContentWide: {
    paddingTop: 0,
    paddingHorizontal: Spacing.one,
  },
  desktopSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  filterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.teal,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterText: {
    color: Palette.white,
    fontSize: 13,
  },
  filterTag: {
    fontWeight: '800',
  },
  clearFilterBtn: {
    backgroundColor: Palette.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  clearFilterText: {
    color: Palette.teal,
    fontSize: 12,
    fontWeight: '700',
  },
  rightSidebar: {
    width: 300,
    flexGrow: 0,
  },
  rightSidebarInner: {
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  trendingCard: {
    backgroundColor: Palette.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.charcoalBorder,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Palette.black,
  },
  trendingWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: Palette.tealTint,
    borderWidth: 1,
    borderColor: Palette.tealBorder,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagChipActive: {
    backgroundColor: Palette.teal,
    borderColor: Palette.teal,
  },
  tagChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: Palette.teal,
  },
  tagChipTextActive: {
    color: Palette.white,
  },
  bottomSafeArea: {
    backgroundColor: Palette.black,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: Palette.black,
    borderTopWidth: 1,
    borderTopColor: Palette.charcoal,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    borderRadius: 8,
    gap: 2,
  },
  bottomTabActive: {
    backgroundColor: Palette.teal,
  },
  bottomTabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Palette.whiteMuted,
  },
  bottomTabLabelActive: {
    color: Palette.white,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
