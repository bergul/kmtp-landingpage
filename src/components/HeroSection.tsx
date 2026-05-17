import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

const TICKER_DATA = [
  { symbol: 'XAUUSD', bid: '3,388.50', ask: '3,392.20', change: '+0.42%', up: true },
  { symbol: 'KGRTRY', bid: '4,150,000', ask: '4,200,000', change: '+0.87%', up: true },
  { symbol: 'FIKSING', bid: '3,390.00', ask: '3,395.00', change: '-0.12%', up: false },
];

const STATS = [
  { value: '6', label: 'Algo Strateji' },
  { value: '<5ms', label: 'Emir Gecikmesi' },
  { value: 'FIX 5.0 SP2', label: 'Protokol' },
  { value: '7/24', label: 'İzleme' },
];

interface HeroSectionProps {
  onDemoPress?: () => void;
  onDocsPress?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDemoPress, onDocsPress }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    ).start();

    const interval = setInterval(() => {
      setTickerIndex((i) => (i + 1) % TICKER_DATA.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container} nativeID="platform">
      {/* Background decorations */}
      <View style={styles.bgGrid} />
      <View style={styles.bgGlow} />

      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        {/* Badge */}
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>
            Borsa İstanbul KMP Piyasası — Canlı
          </Text>
        </View>

        {/* Headline */}
        <Text style={styles.headline}>
          Algoritmik{'\n'}
          <Text style={styles.headlineGold}>Altın Ticareti</Text>
          {'\n'}Platformu
        </Text>

        <Text style={styles.subheadline}>
          KMTP Trader, Borsa İstanbul Kıymetli Madenler Piyasası'nda{'\n'}
          6 ayrı algoritmik strateji ile otomatik emir yönetimi sunan{'\n'}
          profesyonel masaüstü ticaret çözümüdür.
        </Text>

        {/* CTA Buttons */}
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.primaryBtn} onPress={onDemoPress}>
            <Text style={styles.primaryBtnText}>Demo Talep Et →</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={onDocsPress}>
            <Text style={styles.secondaryBtnText}>Dokümantasyon</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Live Ticker Card */}
        <Animated.View
          style={[styles.tickerCard, { transform: [{ scale: pulseAnim }] }]}
        >
          <View style={styles.tickerHeader}>
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>CANLI</Text>
            </View>
            <Text style={styles.tickerTitle}>Market Watch</Text>
          </View>

          <View style={styles.tickerBody}>
            {TICKER_DATA.map((item, i) => (
              <View
                key={item.symbol}
                style={[
                  styles.tickerRow,
                  i === tickerIndex && styles.tickerRowActive,
                ]}
              >
                <Text style={styles.tickerSymbol}>{item.symbol}</Text>
                <View style={styles.tickerPrices}>
                  <View style={styles.priceCol}>
                    <Text style={styles.priceLabel}>BID</Text>
                    <Text style={styles.priceValue}>{item.bid}</Text>
                  </View>
                  <View style={styles.priceDivider} />
                  <View style={styles.priceCol}>
                    <Text style={styles.priceLabel}>ASK</Text>
                    <Text style={styles.priceValue}>{item.ask}</Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.tickerChange,
                    { color: item.up ? Colors.green.primary : Colors.red.primary },
                  ]}
                >
                  {item.change}
                </Text>
              </View>
            ))}
          </View>

          {/* FIX Status */}
          <View style={styles.tickerFooter}>
            <View style={styles.fixStatus}>
              <View style={[styles.statusDot, { backgroundColor: Colors.green.primary }]} />
              <Text style={styles.fixText}>FIX 5.0 SP2 Bağlı</Text>
            </View>
            <View style={styles.fixStatus}>
              <View style={[styles.statusDot, { backgroundColor: Colors.blue.primary }]} />
              <Text style={styles.fixText}>WebSocket Aktif</Text>
            </View>
            <View style={styles.fixStatus}>
              <View style={[styles.statusDot, { backgroundColor: Colors.gold.primary }]} />
              <Text style={styles.fixText}>DB Online</Text>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.primary,
    paddingTop: Spacing.xxxl + Spacing.xl,
    paddingBottom: Spacing.xxxl,
    paddingHorizontal: Spacing.xl,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 700,
    alignItems: 'center',
  },
  bgGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.04,
    backgroundImage:
      'linear-gradient(rgba(245,166,35,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.5) 1px, transparent 1px)' as any,
    backgroundSize: '50px 50px' as any,
  },
  bgGlow: {
    position: 'absolute',
    top: -200,
    left: '50%' as any,
    marginLeft: -400,
    width: 800,
    height: 600,
    borderRadius: 400,
    backgroundColor: 'rgba(245, 166, 35, 0.04)',
  },
  content: {
    maxWidth: 960,
    width: '100%',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gold.muted,
    borderWidth: 1,
    borderColor: Colors.gold.border,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    marginBottom: Spacing.xl,
    gap: Spacing.xs,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gold.primary,
  },
  badgeText: {
    ...Typography.xs,
    color: Colors.gold.primary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  headline: {
    ...Typography.hero,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  headlineGold: {
    color: Colors.gold.primary,
  },
  subheadline: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.xxl,
    lineHeight: 28,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  primaryBtn: {
    backgroundColor: Colors.gold.primary,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
  },
  primaryBtnText: {
    ...Typography.body,
    color: '#000',
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border.gold,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
  },
  secondaryBtnText: {
    ...Typography.body,
    color: Colors.text.primary,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.xxxl,
    marginBottom: Spacing.xxl,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.gold.primary,
    letterSpacing: -0.5,
  },
  statLabel: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  tickerCard: {
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.gold,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    width: '100%',
    maxWidth: 680,
  },
  tickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green.primary,
  },
  liveText: {
    ...Typography.label,
    color: Colors.green.primary,
  },
  tickerTitle: {
    ...Typography.small,
    color: Colors.text.muted,
    fontWeight: '600',
  },
  tickerBody: {
    gap: Spacing.xs,
  },
  tickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.sm,
  },
  tickerRowActive: {
    backgroundColor: Colors.gold.glow,
    borderWidth: 1,
    borderColor: Colors.gold.border,
  },
  tickerSymbol: {
    ...Typography.small,
    color: Colors.text.primary,
    fontWeight: '700',
    width: 90,
    letterSpacing: 0.5,
  },
  tickerPrices: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
    justifyContent: 'center',
  },
  priceCol: {
    alignItems: 'center',
  },
  priceLabel: {
    ...Typography.xs,
    color: Colors.text.muted,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  priceValue: {
    ...Typography.small,
    color: Colors.text.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  priceDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.border.primary,
  },
  tickerChange: {
    ...Typography.small,
    fontWeight: '700',
    width: 70,
    textAlign: 'right',
  },
  tickerFooter: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.subtle,
    flexWrap: 'wrap',
  },
  fixStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  fixText: {
    ...Typography.xs,
    color: Colors.text.muted,
  },
});
