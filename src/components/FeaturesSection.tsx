import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

const FEATURES = [
  {
    icon: '⚡',
    title: 'FIX 5.0 SP2 Protokolü',
    description:
      'Borsa İstanbul KMP piyasasıyla endüstri standardı FIX 5.0 SP2 protokolü üzerinden doğrudan bağlantı. New Order Single, Cancel ve Execution Report mesajları.',
    tag: 'Düşük Gecikme',
    tagColor: Colors.gold.primary,
  },
  {
    icon: '🔄',
    title: 'WebSocket Gerçek Zamanlı Veri',
    description:
      'Python WebSocket sunucusu üzerinden anlık piyasa verileri (XAUUSD, KGRTRY) ve OrderBook akışı. Sıfır gecikme ile emir defteri takibi.',
    tag: 'Canlı Akış',
    tagColor: Colors.blue.primary,
  },
  {
    icon: '🤖',
    title: '6 Algoritmik Strateji',
    description:
      'USD/ONS Al/Sat, TRY/KG Al/Sat ve FİKSİNG Al/Sat stratejileri. Her biri bağımsız thread\'de çalışır, eş zamanlı işlem imkânı sunar.',
    tag: 'Otomasyon',
    tagColor: Colors.green.primary,
  },
  {
    icon: '📋',
    title: 'Manuel Order Entry',
    description:
      'OrderBook\'tan tek tıkla emir girişi. Spread, offset ve vade (T+0..T+3) parametreleriyle esnek fiyat hesaplama formülü.',
    tag: 'Yarı-Otomasyon',
    tagColor: Colors.gold.primary,
  },
  {
    icon: '📊',
    title: 'Fiyat Fark Grafiği',
    description:
      'Seans işlemleri ile XAUUSD/KGRTRY referans fiyatları arasındaki spread\'i görselleştiren interaktif grafik. Strateji optimizasyonu için kritik.',
    tag: 'Analitik',
    tagColor: Colors.blue.primary,
  },
  {
    icon: '🗄️',
    title: 'PostgreSQL + EF Core',
    description:
      'Tüm strateji başlatma/durdurma logları, emir geçmişi ve fiyat kayıtları PostgreSQL veritabanında saklanır. Kapsamlı raporlama altyapısı.',
    tag: 'Veri Yönetimi',
    tagColor: Colors.green.primary,
  },
];

export const FeaturesSection: React.FC = () => {
  const isWide = width >= 900;
  const isMedium = width >= 600;

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>PLATFORM ÖZELLİKLERİ</Text>
          <Text style={styles.sectionTitle}>
            Kurumsal Kalitede{'\n'}
            <Text style={styles.titleAccent}>Ticaret Altyapısı</Text>
          </Text>
          <Text style={styles.sectionDesc}>
            .NET 8 üzerine inşa edilmiş, FIX protokolü entegrasyonlu ve{'\n'}
            gerçek zamanlı veri akışıyla donanmış profesyonel trading platformu.
          </Text>
        </View>

        {/* Feature Grid */}
        <View style={[styles.grid, isWide ? styles.grid3 : isMedium ? styles.grid2 : styles.grid1]}>
          {FEATURES.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </View>

        {/* Tech Stack Banner */}
        <View style={styles.techBanner}>
          <Text style={styles.techBannerLabel}>TEKNOLOJİ STACK</Text>
          <View style={styles.techRow}>
            {['.NET 8', 'WinForms', 'FIX 5.0 SP2', 'Python', 'PostgreSQL', 'EF Core', 'WebSocket'].map(
              (tech) => (
                <View key={tech} style={styles.techChip}>
                  <Text style={styles.techChipText}>{tech}</Text>
                </View>
              )
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, tag, tagColor }) => (
  <View style={styles.card}>
    <View style={styles.cardTop}>
      <View style={[styles.iconBox, { backgroundColor: tagColor + '20' }]}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <View style={[styles.tag, { backgroundColor: tagColor + '20', borderColor: tagColor + '50' }]}>
        <Text style={[styles.tagText, { color: tagColor }]}>{tag}</Text>
      </View>
    </View>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDesc}>{description}</Text>
    <View style={[styles.cardAccent, { backgroundColor: tagColor }]} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.secondary,
    paddingVertical: Spacing.xxxl + Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  inner: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.gold.primary,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h1,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  titleAccent: {
    color: Colors.gold.primary,
  },
  sectionDesc: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 28,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
    marginBottom: Spacing.xxxl,
  },
  grid1: { flexDirection: 'column' },
  grid2: { flexDirection: 'row' },
  grid3: { flexDirection: 'row' },
  card: {
    flex: 1,
    minWidth: 280,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 22,
  },
  tag: {
    borderWidth: 1,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  tagText: {
    ...Typography.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  cardTitle: {
    ...Typography.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  cardDesc: {
    ...Typography.small,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  cardAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 3,
    height: '100%' as any,
    borderTopLeftRadius: Radius.lg,
    borderBottomLeftRadius: Radius.lg,
    opacity: 0.6,
  },

  // Tech Banner
  techBanner: {
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  techBannerLabel: {
    ...Typography.label,
    color: Colors.text.muted,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  techChip: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
  },
  techChipText: {
    ...Typography.small,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
});
