import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Dimensions,
  Platform,
} from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

const NAV_LINKS = [
  { label: 'Platform', anchor: '#platform' },
  { label: 'Stratejiler', anchor: '#strategies' },
  { label: 'Güvenlik', anchor: '#security' },
  { label: 'İletişim', anchor: '#contact' },
];

interface HeaderProps {
  onCTAPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCTAPress }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavPress = (anchor: string) => {
    if (isWeb) {
      const el = document.querySelector(anchor);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoIconText}>⬡</Text>
          </View>
          <View>
            <Text style={styles.logoText}>KMTP</Text>
            <Text style={styles.logoSub}>TRADER</Text>
          </View>
        </View>

        {/* Desktop Nav */}
        {width >= 768 && (
          <View style={styles.navRow}>
            {NAV_LINKS.map((link) => (
              <TouchableOpacity
                key={link.anchor}
                onPress={() => handleNavPress(link.anchor)}
                style={styles.navItem}
              >
                <Text style={styles.navText}>{link.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* CTA */}
        <View style={styles.actions}>
          {width >= 768 && (
            <TouchableOpacity style={styles.ctaButton} onPress={onCTAPress}>
              <Text style={styles.ctaText}>Demo Talep Et</Text>
            </TouchableOpacity>
          )}
          {width < 768 && (
            <TouchableOpacity
              style={styles.menuBtn}
              onPress={() => setMenuOpen(!menuOpen)}
            >
              <Text style={styles.menuIcon}>{menuOpen ? '✕' : '☰'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Mobile Menu */}
      {menuOpen && width < 768 && (
        <View style={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <TouchableOpacity
              key={link.anchor}
              onPress={() => handleNavPress(link.anchor)}
              style={styles.mobileNavItem}
            >
              <Text style={styles.mobileNavText}>{link.label}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.ctaButton, { marginTop: Spacing.md }]}
            onPress={onCTAPress}
          >
            <Text style={styles.ctaText}>Demo Talep Et</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.overlay,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.primary,
    position: 'sticky' as any,
    top: 0,
    zIndex: 100,
  },
  inner: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    backgroundColor: Colors.gold.muted,
    borderWidth: 1,
    borderColor: Colors.gold.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIconText: {
    fontSize: 20,
    color: Colors.gold.primary,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.gold.primary,
    letterSpacing: 2,
  },
  logoSub: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.text.muted,
    letterSpacing: 3,
    marginTop: -2,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  navItem: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
  },
  navText: {
    ...Typography.small,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  ctaButton: {
    backgroundColor: Colors.gold.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.full,
  },
  ctaText: {
    ...Typography.small,
    color: '#000',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  menuBtn: {
    padding: Spacing.sm,
  },
  menuIcon: {
    fontSize: 20,
    color: Colors.text.primary,
  },
  mobileMenu: {
    backgroundColor: Colors.bg.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  mobileNavItem: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.subtle,
  },
  mobileNavText: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
});
