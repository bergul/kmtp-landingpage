import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

const ARCH_LAYERS = [
  {
    label: 'Borsa İstanbul',
    sublabel: 'KMP Piyasası',
    color: Colors.gold.primary,
    icon: '🏛️',
  },
  {
    label: 'FIX 5.0 SP2 Protokolü',
    sublabel: 'Emir İletişim Katmanı',
    color: Colors.blue.primary,
    icon: '🔌',
  },
  {
    label: 'FIX Engine Service',
    sublabel: 'New Order / Cancel / Execution',
    color: Colors.blue.primary,
    icon: '⚙️',
  },
  {
    label: 'KMTP Trader Core',
    sublabel: '6 Strateji + Order Entry + OrderBook',
    color: Colors.gold.primary,
    icon: '🖥️',
    highlight: true,
  },
  {
    label: 'Veri Katmanı',
    sublabel: 'PostgreSQL + WebSocket Server',
    color: Colors.green.primary,
    icon: '🗄️',
  },
];

const ORDER_LIFECYCLE = [
  { state: 'Running', desc: 'Koşul kontrolü', color: Colors.blue.primary, icon: '🔄' },
  { state: 'OrderSent', desc: 'FIX emri gönderildi', color: Colors.gold.primary, icon: '📤' },
  { state: 'Filled', desc: 'Emir eşleşti ✓', color: Colors.green.primary, icon: '✅' },
  { state: 'Rejected', desc: 'Borsa reddi', color: Colors.red.primary, icon: '❌' },
  { state: 'Timeout', desc: '5 sn → İptal', color: Colors.text.muted, icon: '⏱️' },
  { state: 'Cancelled', desc: 'İptal onaylandı', color: Colors.text.secondary, icon: '🚫' },
];

const SYMBOL_PARTS = [
  { part: 'AU', desc: 'Altın (Gold)' },
  { part: 'US / TL', desc: 'USD / TRY cinsinden' },
  { part: 'S / F', desc: 'Standart / Fiksing' },
  { part: '995.0', desc: 'Saflık derecesi' },
  { part: 'BIM / BOM', desc: 'Yurt içi / Yurt dışı rafineri' },
  { part: '1K', desc: '1 Kilogram birim' },
  { part: 'DDMM', desc: 'Valör tarihi' },
];

export const ArchitectureSection: React.FC = () => {
  const isWide = width >= 900;

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>MİMARİ & YAPI</Text>
          <Text style={styles.sectionTitle}>
            Katmanlı{' '}
            <Text style={styles.titleAccent}>Sistem Mimarisi</Text>
          </Text>
          <Text style={styles.sectionDesc}>
            FIX protokolünden veritabanına kadar her katman bağımsız ve ölçeklenebilir.
          </Text>
        </View>

        <View style={[styles.layout, isWide && styles.layoutRow]}>
          {/* Architecture Diagram */}
          <View style={styles.archCard}>
            <Text style={styles.cardTitle}>Platform Katmanları</Text>
            <View style={styles.archLayers}>
              {ARCH_LAYERS.map((layer, i) => (
                <React.Fragment key={i}>
                  <View
                    style={[
                      styles.layerBox,
                      layer.highlight && styles.layerHighlight,
                      {
                        borderColor: layer.highlight
                          ? Colors.gold.border
                          : Colors.border.primary,
                      },
                    ]}
                  >
                    <Text style={styles.layerIcon}>{layer.icon}</Text>
                    <View style={styles.layerInfo}>
                      <Text
                        style={[
                          styles.layerLabel,
                          { color: layer.highlight ? Colors.gold.primary : Colors.text.primary },
                        ]}
                      >
                        {layer.label}
                      </Text>
                      <Text style={styles.layerSub}>{layer.sublabel}</Text>
                    </View>
                    <View style={[styles.layerDot, { backgroundColor: layer.color }]} />
                  </View>
                  {i < ARCH_LAYERS.length - 1 && (
                    <View style={styles.layerConnector}>
                      <View style={[styles.connectorLine, { backgroundColor: layer.color + '50' }]} />
                    </View>
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          {/* Order Lifecycle */}
          <View style={styles.lifecycleCard}>
            <Text style={styles.cardTitle}>Emir Yaşam Döngüsü</Text>
            <View style={styles.lifecycle}>
              {ORDER_LIFECYCLE.map((step, i) => (
                <View key={i} style={styles.lifecycleRow}>
                  <View style={[styles.lcDot, { backgroundColor: step.color }]} />
                  <View style={styles.lcInfo}>
                    <Text style={[styles.lcState, { color: step.color }]}>
                      {step.icon} {step.state}
                    </Text>
                    <Text style={styles.lcDesc}>{step.desc}</Text>
                  </View>
                  {i < ORDER_LIFECYCLE.length - 1 && (
                    <View style={styles.lcConnector} />
                  )}
                </View>
              ))}
            </View>

            {/* 5 sec timeout callout */}
            <View style={styles.timeoutBox}>
              <Text style={styles.timeoutIcon}>⏱️</Text>
              <View>
                <Text style={styles.timeoutTitle}>5 Saniye Timeout</Text>
                <Text style={styles.timeoutDesc}>
                  Emir eşleşmezse otomatik cancel gönderilir,{'\n'}
                  strateji kendini durdurur.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Symbol Format */}
        <View style={styles.symbolCard}>
          <Text style={styles.cardTitle}>Sembol Format Şeması</Text>
          <View style={styles.symbolExample}>
            <Text style={styles.symbolFull}>AU _ US _ S _ 995.0 _ BIM _ 1K _ 0904</Text>
          </View>
          <View style={styles.symbolParts}>
            {SYMBOL_PARTS.map((p, i) => (
              <View key={i} style={styles.symbolPart}>
                <Text style={styles.symbolPartCode}>{p.part}</Text>
                <Text style={styles.symbolPartDesc}>{p.desc}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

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
    gap: Spacing.xl,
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
  },

  layout: {
    gap: Spacing.lg,
  },
  layoutRow: {
    flexDirection: 'row',
  },

  // Architecture Card
  archCard: {
    flex: 1,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
  },
  cardTitle: {
    ...Typography.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
  },
  archLayers: {
    gap: 0,
  },
  layerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  layerHighlight: {
    backgroundColor: Colors.gold.glow,
  },
  layerIcon: {
    fontSize: 18,
  },
  layerInfo: {
    flex: 1,
  },
  layerLabel: {
    ...Typography.small,
    fontWeight: '700',
  },
  layerSub: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 2,
  },
  layerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  layerConnector: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  connectorLine: {
    width: 2,
    height: 16,
    borderRadius: 1,
  },

  // Lifecycle Card
  lifecycleCard: {
    flex: 1,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  lifecycle: {
    position: 'relative',
  },
  lifecycleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
  },
  lcDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  lcInfo: {
    flex: 1,
  },
  lcState: {
    ...Typography.small,
    fontWeight: '700',
  },
  lcDesc: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 2,
  },
  lcConnector: {
    position: 'absolute',
    left: 4,
    top: '100%',
    width: 2,
    height: 8,
    backgroundColor: Colors.border.primary,
  },

  timeoutBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    backgroundColor: Colors.gold.glow,
    borderWidth: 1,
    borderColor: Colors.gold.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  timeoutIcon: {
    fontSize: 20,
  },
  timeoutTitle: {
    ...Typography.small,
    color: Colors.gold.primary,
    fontWeight: '700',
    marginBottom: 4,
  },
  timeoutDesc: {
    ...Typography.xs,
    color: Colors.text.secondary,
    lineHeight: 18,
  },

  // Symbol Card
  symbolCard: {
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  symbolExample: {
    backgroundColor: Colors.bg.primary,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  symbolFull: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: Colors.gold.primary,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
  },
  symbolParts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  symbolPart: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    minWidth: 120,
    flex: 1,
  },
  symbolPartCode: {
    ...Typography.small,
    color: Colors.gold.primary,
    fontWeight: '700',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  symbolPartDesc: {
    ...Typography.xs,
    color: Colors.text.muted,
  },
});
