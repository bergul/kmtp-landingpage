import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

const SECURITY_ITEMS = [
  {
    icon: '⏱️',
    title: '5 Saniye Timeout',
    description:
      'Gönderilen emir 5 saniye içinde eşleşmezse sistem otomatik olarak cancel emri gönderir. Açık pozisyon kalmaması garantilenir.',
    badge: 'Kritik',
    badgeColor: Colors.red.primary,
  },
  {
    icon: '🔐',
    title: 'Tek Emir Prensibi',
    description:
      'Her strateji tetiklendiğinde yalnızca 1 emir gönderir ve kendini durdurur. Kasıtsız çoklu emir oluşumu tamamen engellenir.',
    badge: 'Risk Yönetimi',
    badgeColor: Colors.gold.primary,
  },
  {
    icon: '🔒',
    title: 'Thread-Safe Lock',
    description:
      'Strateji değerlendirme döngüsü lock(_lock) mekanizmasıyla korunur. Eş zamanlı thread yarışından kaynaklanan çift emir önlenir.',
    badge: 'Eşzamanlılık',
    badgeColor: Colors.blue.primary,
  },
  {
    icon: '✅',
    title: 'Onay Diyaloğu',
    description:
      'Manuel Order Entry\'den gönderilecek tüm emirler için kullanıcı onayı zorunludur. Yanlışlıkla emir gönderimi imkânsız kılınır.',
    badge: 'Kullanıcı Güvenliği',
    badgeColor: Colors.green.primary,
  },
  {
    icon: '📭',
    title: 'OrderBook Kontrol',
    description:
      'OrderBook boş veya filtreye uygun emir yoksa strateji otomatik olarak işlem yapmaz ve durur. Geçersiz emirler engellenir.',
    badge: 'Veri Doğrulama',
    badgeColor: Colors.gold.primary,
  },
  {
    icon: '🧮',
    title: 'Fiyat Doğrulama',
    description:
      'Sıfır, negatif veya make-sense olmayan fiyat/miktar girişleri sistematik olarak engellenir. Sınır kontrolleri her emir tipinde aktiftir.',
    badge: 'Validasyon',
    badgeColor: Colors.blue.primary,
  },
  {
    icon: '📝',
    title: 'DB Loglama',
    description:
      'Tüm strateji aktivasyonları, emir gönderimler, dolum bildirimleri ve iptal olayları PostgreSQL\'e zaman damgasıyla kaydedilir.',
    badge: 'Denetim İzi',
    badgeColor: Colors.green.primary,
  },
  {
    icon: '📡',
    title: 'Execution Report İzleme',
    description:
      'FIX Execution Report mesajları (Filled/Rejected/Cancelled) anlık işlenerek strateji durumu güncellenir. Hiçbir sonuç kaçırılmaz.',
    badge: 'Gerçek Zamanlı',
    badgeColor: Colors.gold.primary,
  },
];

export const SecuritySection: React.FC = () => {
  const isWide = width >= 900;
  const isMedium = width >= 600;

  return (
    <View style={styles.container} nativeID="security">
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>RİSK & GÜVENLİK</Text>
          <Text style={styles.sectionTitle}>
            8 Katmanlı{' '}
            <Text style={styles.titleAccent}>Güvenlik Mekanizması</Text>
          </Text>
          <Text style={styles.sectionDesc}>
            Her emir, birden fazla doğrulama ve koruma katmanından geçer.{'\n'}
            Sermaye koruması platformun temel tasarım ilkesidir.
          </Text>
        </View>

        {/* Security Grid */}
        <View style={[styles.grid, isWide ? styles.grid4 : isMedium ? styles.grid2 : styles.grid1]}>
          {SECURITY_ITEMS.map((item, i) => (
            <View key={i} style={styles.secCard}>
              <View style={styles.secCardTop}>
                <Text style={styles.secIcon}>{item.icon}</Text>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: item.badgeColor + '20', borderColor: item.badgeColor + '50' },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: item.badgeColor }]}>
                    {item.badge}
                  </Text>
                </View>
              </View>
              <Text style={styles.secTitle}>{item.title}</Text>
              <Text style={styles.secDesc}>{item.description}</Text>
            </View>
          ))}
        </View>

        {/* Compliance Banner */}
        <View style={styles.complianceBanner}>
          <View style={styles.complianceLeft}>
            <Text style={styles.complianceIcon}>🏛️</Text>
            <View>
              <Text style={styles.complianceTitle}>Borsa İstanbul Uyumlu</Text>
              <Text style={styles.complianceDesc}>
                FIX 5.0 SP2 protokol standardına tam uyum · KMP Piyasası merkezi emir kuralları korunur
              </Text>
            </View>
          </View>
          <View style={styles.complianceStats}>
            <View style={styles.compStat}>
              <Text style={styles.compStatValue}>100%</Text>
              <Text style={styles.compStatLabel}>FIX Uyumluluk</Text>
            </View>
            <View style={styles.compStatDivider} />
            <View style={styles.compStat}>
              <Text style={styles.compStatValue}>0</Text>
              <Text style={styles.compStatLabel}>Çift Emir Riski</Text>
            </View>
            <View style={styles.compStatDivider} />
            <View style={styles.compStat}>
              <Text style={styles.compStatValue}>8</Text>
              <Text style={styles.compStatLabel}>Güvenlik Katmanı</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.primary,
    paddingVertical: Spacing.xxxl + Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  inner: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
    gap: Spacing.xxxl,
  },
  sectionHeader: {
    alignItems: 'center',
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
    gap: Spacing.md,
  },
  grid1: { flexDirection: 'column' },
  grid2: { flexDirection: 'row' },
  grid4: { flexDirection: 'row' },

  secCard: {
    flex: 1,
    minWidth: 220,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  secCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  secIcon: {
    fontSize: 24,
  },
  badge: {
    borderWidth: 1,
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    ...Typography.xs,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  secTitle: {
    ...Typography.small,
    color: Colors.text.primary,
    fontWeight: '700',
  },
  secDesc: {
    ...Typography.xs,
    color: Colors.text.secondary,
    lineHeight: 18,
  },

  // Compliance Banner
  complianceBanner: {
    backgroundColor: Colors.gold.glow,
    borderWidth: 1,
    borderColor: Colors.gold.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.xl,
  },
  complianceLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    flex: 1,
  },
  complianceIcon: {
    fontSize: 32,
  },
  complianceTitle: {
    ...Typography.h4,
    color: Colors.gold.primary,
    marginBottom: Spacing.xs,
  },
  complianceDesc: {
    ...Typography.small,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  complianceStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
    flexWrap: 'wrap',
  },
  compStat: {
    alignItems: 'center',
  },
  compStatValue: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.gold.primary,
  },
  compStatLabel: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 2,
    textAlign: 'center',
  },
  compStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border.gold,
  },
});
