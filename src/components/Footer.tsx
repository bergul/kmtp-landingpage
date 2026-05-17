import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

const FOOTER_LINKS = [
  {
    group: 'Platform',
    links: ['Strateji Modülleri', 'Order Entry', 'OrderBook', 'Fiyat Grafiği'],
  },
  {
    group: 'Altyapı',
    links: ['FIX 5.0 SP2 Entegrasyon', 'WebSocket API', 'PostgreSQL', 'Risk Yönetimi'],
  },
  {
    group: 'Kurumsal',
    links: ['Hakkımızda', 'Demo Talep', 'Dokümantasyon', 'İletişim'],
  },
];

export const Footer: React.FC = () => {
  const isWide = width >= 768;

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Top Row */}
        <View style={[styles.topRow, isWide && styles.topRowWide]}>
          {/* Brand */}
          <View style={styles.brand}>
            <View style={styles.logoRow}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoIconText}>⬡</Text>
              </View>
              <View>
                <Text style={styles.logoText}>KMTP TRADER</Text>
                <Text style={styles.logoSub}>Algoritmik Altın Ticareti Platformu</Text>
              </View>
            </View>
            <Text style={styles.brandDesc}>
              Borsa İstanbul Kıymetli Madenler ve Taşlar Piyasası için tasarlanmış,
              FIX 5.0 SP2 protokolü tabanlı profesyonel algoritmik trading çözümü.
            </Text>
            <View style={styles.badges}>
              <View style={styles.techBadge}>
                <Text style={styles.techBadgeText}>.NET 8</Text>
              </View>
              <View style={styles.techBadge}>
                <Text style={styles.techBadgeText}>FIX 5.0 SP2</Text>
              </View>
              <View style={styles.techBadge}>
                <Text style={styles.techBadgeText}>PostgreSQL</Text>
              </View>
            </View>
          </View>

          {/* Link Groups */}
          {isWide && (
            <View style={styles.linkGroups}>
              {FOOTER_LINKS.map((group) => (
                <View key={group.group} style={styles.linkGroup}>
                  <Text style={styles.linkGroupTitle}>{group.group}</Text>
                  {group.links.map((link) => (
                    <TouchableOpacity key={link} style={styles.linkItem}>
                      <Text style={styles.linkText}>{link}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Bottom Row */}
        <View style={[styles.bottomRow, isWide && styles.bottomRowWide]}>
          <Text style={styles.copyright}>
            © 2026 KMTP Trader v1.0 — Tüm hakları saklıdır.
          </Text>
          <Text style={styles.disclaimer}>
            Borsa İstanbul KMP Piyasası — Kurumsal Kullanım
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border.primary,
    paddingTop: Spacing.xxxl,
    paddingBottom: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  inner: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
    gap: Spacing.xxl,
  },

  topRow: {
    gap: Spacing.xxxl,
  },
  topRowWide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  // Brand
  brand: {
    maxWidth: 340,
    gap: Spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Colors.gold.muted,
    borderWidth: 1,
    borderColor: Colors.gold.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIconText: {
    fontSize: 18,
    color: Colors.gold.primary,
  },
  logoText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.gold.primary,
    letterSpacing: 2,
  },
  logoSub: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 1,
  },
  brandDesc: {
    ...Typography.small,
    color: Colors.text.muted,
    lineHeight: 22,
  },
  badges: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  techBadge: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  techBadgeText: {
    ...Typography.xs,
    color: Colors.text.muted,
    fontWeight: '600',
  },

  // Link Groups
  linkGroups: {
    flexDirection: 'row',
    gap: Spacing.xxxl,
  },
  linkGroup: {
    gap: Spacing.sm,
    minWidth: 130,
  },
  linkGroupTitle: {
    ...Typography.small,
    color: Colors.text.primary,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  linkItem: {
    paddingVertical: 3,
  },
  linkText: {
    ...Typography.small,
    color: Colors.text.muted,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border.primary,
  },

  bottomRow: {
    gap: Spacing.sm,
    alignItems: 'center',
  },
  bottomRowWide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  copyright: {
    ...Typography.small,
    color: Colors.text.muted,
  },
  disclaimer: {
    ...Typography.small,
    color: Colors.text.muted,
  },
});
