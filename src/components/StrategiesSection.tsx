import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

type StrategyKey = 'usd_buy' | 'usd_sell' | 'try_buy' | 'try_sell' | 'fix_buy' | 'fix_sell';

interface Strategy {
  id: StrategyKey;
  icon: string;
  market: string;
  side: 'BUY' | 'SELL';
  label: string;
  description: string;
  formula: string;
  params: Array<{ key: string; value: string; desc: string }>;
  example: { from: string; to: string; result: string };
  color: string;
}

const STRATEGIES: Strategy[] = [
  {
    id: 'usd_buy',
    icon: '📈',
    market: 'KMP ALTIN - STANDART',
    side: 'BUY',
    label: 'USD/ONS Alış',
    description:
      'XAUUSD Bid referans fiyatına göre, KMP OrderBook\'taki satıcılardan MaxSpread koşulunu sağlayan emirleri otomatik satın alır.',
    formula: 'Fark = SatıcıFiyatı − XAUUSD Bid ≤ MaxSpread → ALIŞ EMRİ',
    params: [
      { key: 'Max Spread', value: '1.00 - 5.00 USD', desc: 'Kabul edilebilir maksimum fark' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'Her emirde işlenecek miktar' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi seçimi' },
    ],
    example: {
      from: 'XAUUSD Bid = 3,388 | Satıcı = 3,392 | Fark = 4.00',
      to: 'MaxSpread = 5.00 → 4.00 ≤ 5.00',
      result: 'BUY EMRİ GÖNDERİLDİ @ 3,392',
    },
    color: Colors.green.primary,
  },
  {
    id: 'usd_sell',
    icon: '📉',
    market: 'KMP ALTIN - STANDART',
    side: 'SELL',
    label: 'USD/ONS Satış',
    description:
      'XAUUSD Ask fiyatına göre, OrderBook alıcılarından MinSpread koşulunu karşılayan en yüksek fiyatlı alıcıya otomatik satış yapar.',
    formula: 'Fark = AlıcıFiyatı − XAUUSD Ask ≥ MinSpread → SATIŞ EMRİ',
    params: [
      { key: 'Min Spread', value: '1.00 - 5.00 USD', desc: 'Kabul edilebilir minimum fark' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'İşlem miktarı' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi' },
    ],
    example: {
      from: 'XAUUSD Ask = 3,392 | Alıcı = 3,398 | Fark = 6.00',
      to: 'MinSpread = 5.00 → 6.00 ≥ 5.00',
      result: 'SELL EMRİ GÖNDERİLDİ @ 3,398',
    },
    color: Colors.red.primary,
  },
  {
    id: 'try_buy',
    icon: '₺📈',
    market: 'KMP ALTIN - STANDART',
    side: 'BUY',
    label: 'TRY/KG Alış',
    description:
      'KGRTRY Bid fiyatından Y değeri düşülerek eşik fiyat hesaplanır. Satıcı fiyatı eşiğin altına indiğinde otomatik TL cinsinden alış yapılır.',
    formula: 'Eşik = KGRTRY Bid − Y | SatıcıFiyatı ≤ Eşik → ALIŞ EMRİ',
    params: [
      { key: 'Y Değeri', value: '50.000 - 500.000 TL', desc: 'Bid\'den düşülecek TL fark' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'İşlem miktarı' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi' },
    ],
    example: {
      from: 'KGRTRY Bid = 4,150,000 | Y = 50,000 | Eşik = 4,100,000',
      to: 'Satıcı = 4,095,000 | 4,095,000 ≤ 4,100,000',
      result: 'BUY EMRİ GÖNDERİLDİ @ 4,095,000 TL',
    },
    color: Colors.green.primary,
  },
  {
    id: 'try_sell',
    icon: '₺📉',
    market: 'KMP ALTIN - STANDART',
    side: 'SELL',
    label: 'TRY/KG Satış',
    description:
      'KGRTRY Ask fiyatına Y eklenerek eşik belirlenir. Alıcı fiyatı eşiği aştığında TL cinsinden otomatik satış emri gönderilir.',
    formula: 'Eşik = KGRTRY Ask + Y | AlıcıFiyatı ≥ Eşik → SATIŞ EMRİ',
    params: [
      { key: 'Y Değeri', value: '50.000 - 500.000 TL', desc: 'Ask\'e eklenecek TL prim' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'İşlem miktarı' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi' },
    ],
    example: {
      from: 'KGRTRY Ask = 4,200,000 | Y = 50,000 | Eşik = 4,250,000',
      to: 'Alıcı = 4,260,000 | 4,260,000 ≥ 4,250,000',
      result: 'SELL EMRİ GÖNDERİLDİ @ 4,260,000 TL',
    },
    color: Colors.red.primary,
  },
  {
    id: 'fix_buy',
    icon: '🎯',
    market: 'FİKSİNG',
    side: 'BUY',
    label: 'FİKSİNG Alış',
    description:
      'Borsa İstanbul FİKSİNG piyasasında kullanıcının belirlediği eşik fiyatın altında satıcı çıktığında anında alım yapar. Dışsal referans kullanılmaz.',
    formula: 'SatıcıFiyatı ≤ EşikFiyat → ALIŞ EMRİ (FİKSİNG Sembolü)',
    params: [
      { key: 'Eşik Fiyat', value: 'Kullanıcı belirledi', desc: 'Maksimum kabul fiyatı (USD)' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'İşlem miktarı' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi' },
    ],
    example: {
      from: 'Eşik = 3,500 USD | En düşük Satıcı = 3,490 USD',
      to: '3,490 ≤ 3,500 → Koşul Sağlandı',
      result: 'BUY EMRİ GÖNDERİLDİ (AU_US_F_...) @ 3,490',
    },
    color: Colors.gold.primary,
  },
  {
    id: 'fix_sell',
    icon: '🎯',
    market: 'FİKSİNG',
    side: 'SELL',
    label: 'FİKSİNG Satış',
    description:
      'FİKSİNG piyasasında kullanıcının belirlediği eşiğin üzerinde alıcı çıktığında otomatik satış gerçekleştirilir. Saf eşik tabanlı mantık.',
    formula: 'AlıcıFiyatı ≥ EşikFiyat → SATIŞ EMRİ (FİKSİNG Sembolü)',
    params: [
      { key: 'Eşik Fiyat', value: 'Kullanıcı belirledi', desc: 'Minimum kabul fiyatı (USD)' },
      { key: 'Miktar', value: '1 - 50 kg', desc: 'İşlem miktarı' },
      { key: 'Vade', value: 'T+0 .. T+3', desc: 'Takas tarihi' },
    ],
    example: {
      from: 'Eşik = 3,500 USD | En yüksek Alıcı = 3,510 USD',
      to: '3,510 ≥ 3,500 → Koşul Sağlandı',
      result: 'SELL EMRİ GÖNDERİLDİ (AU_US_F_...) @ 3,510',
    },
    color: Colors.gold.primary,
  },
];

export const StrategiesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<StrategyKey>('usd_buy');

  const activeStrategy = STRATEGIES.find((s) => s.id === activeId)!;
  const isWide = width >= 900;

  return (
    <View style={styles.container} nativeID="strategies">
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>ALGORİTMİK STRATEJİLER</Text>
          <Text style={styles.sectionTitle}>
            6 Bağımsız{' '}
            <Text style={styles.titleAccent}>Strateji Motoru</Text>
          </Text>
          <Text style={styles.sectionDesc}>
            Her strateji kendi thread'inde çalışır. Eş zamanlı alış-satış,{'\n'}
            TRY ve USD bazlı işlemler ile FİKSİNG piyasasını kapsar.
          </Text>
        </View>

        <View style={[styles.layout, isWide && styles.layoutRow]}>
          {/* Strategy Tabs */}
          <View style={styles.tabs}>
            {STRATEGIES.map((s) => (
              <TouchableOpacity
                key={s.id}
                style={[styles.tab, activeId === s.id && styles.tabActive]}
                onPress={() => setActiveId(s.id)}
              >
                <Text style={styles.tabIcon}>{s.icon}</Text>
                <View style={styles.tabInfo}>
                  <Text
                    style={[styles.tabLabel, activeId === s.id && styles.tabLabelActive]}
                  >
                    {s.label}
                  </Text>
                  <Text style={styles.tabMarket}>{s.market}</Text>
                </View>
                <View
                  style={[
                    styles.tabSide,
                    {
                      backgroundColor:
                        s.side === 'BUY' ? Colors.green.muted : Colors.red.muted,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabSideText,
                      {
                        color: s.side === 'BUY' ? Colors.green.primary : Colors.red.primary,
                      },
                    ]}
                  >
                    {s.side}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Detail Panel */}
          <View style={styles.detail}>
            <View style={styles.detailHeader}>
              <View>
                <Text style={styles.detailTitle}>{activeStrategy.label}</Text>
                <View style={styles.detailMeta}>
                  <Text style={styles.detailMarket}>{activeStrategy.market}</Text>
                  <View
                    style={[
                      styles.detailSideBadge,
                      {
                        backgroundColor:
                          activeStrategy.side === 'BUY'
                            ? Colors.green.muted
                            : Colors.red.muted,
                        borderColor:
                          activeStrategy.side === 'BUY'
                            ? Colors.green.border
                            : Colors.red.muted,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.detailSideText,
                        {
                          color:
                            activeStrategy.side === 'BUY'
                              ? Colors.green.primary
                              : Colors.red.primary,
                        },
                      ]}
                    >
                      {activeStrategy.side}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <Text style={styles.detailDesc}>{activeStrategy.description}</Text>

            {/* Formula */}
            <View style={styles.formulaBox}>
              <Text style={styles.formulaLabel}>FORMÜL</Text>
              <Text style={styles.formulaText}>{activeStrategy.formula}</Text>
            </View>

            {/* Params */}
            <Text style={styles.paramsLabel}>PARAMETRELER</Text>
            <View style={styles.paramsGrid}>
              {activeStrategy.params.map((p) => (
                <View key={p.key} style={styles.paramCard}>
                  <Text style={styles.paramKey}>{p.key}</Text>
                  <Text style={[styles.paramValue, { color: activeStrategy.color }]}>
                    {p.value}
                  </Text>
                  <Text style={styles.paramDesc}>{p.desc}</Text>
                </View>
              ))}
            </View>

            {/* Example */}
            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>ÖRNEK SENARYO</Text>
              <View style={styles.exampleFlow}>
                <View style={styles.exampleStep}>
                  <Text style={styles.exampleStepNum}>1</Text>
                  <Text style={styles.exampleStepText}>{activeStrategy.example.from}</Text>
                </View>
                <View style={styles.exampleArrow}>
                  <Text style={styles.exampleArrowText}>↓</Text>
                </View>
                <View style={styles.exampleStep}>
                  <Text style={styles.exampleStepNum}>2</Text>
                  <Text style={styles.exampleStepText}>{activeStrategy.example.to}</Text>
                </View>
                <View style={styles.exampleArrow}>
                  <Text style={styles.exampleArrowText}>↓</Text>
                </View>
                <View
                  style={[
                    styles.exampleResult,
                    { borderColor: activeStrategy.color + '50' },
                  ]}
                >
                  <Text style={[styles.exampleResultText, { color: activeStrategy.color }]}>
                    ✓ {activeStrategy.example.result}
                  </Text>
                </View>
              </View>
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

  layout: {
    gap: Spacing.xl,
  },
  layoutRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  // Tabs
  tabs: {
    width: 280,
    gap: Spacing.xs,
    minWidth: 260,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    gap: Spacing.sm,
    backgroundColor: Colors.bg.card,
  },
  tabActive: {
    borderColor: Colors.gold.border,
    backgroundColor: Colors.gold.glow,
  },
  tabIcon: {
    fontSize: 20,
    width: 28,
  },
  tabInfo: {
    flex: 1,
  },
  tabLabel: {
    ...Typography.small,
    color: Colors.text.secondary,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: Colors.text.primary,
  },
  tabMarket: {
    ...Typography.xs,
    color: Colors.text.muted,
    marginTop: 2,
  },
  tabSide: {
    borderRadius: Radius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tabSideText: {
    ...Typography.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Detail
  detail: {
    flex: 1,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.gold,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  detailTitle: {
    ...Typography.h3,
    color: Colors.text.primary,
  },
  detailMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  detailMarket: {
    ...Typography.xs,
    color: Colors.text.muted,
    fontWeight: '600',
  },
  detailSideBadge: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  detailSideText: {
    ...Typography.xs,
    fontWeight: '800',
    letterSpacing: 1,
  },
  detailDesc: {
    ...Typography.small,
    color: Colors.text.secondary,
    lineHeight: 22,
  },

  formulaBox: {
    backgroundColor: Colors.bg.primary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  formulaLabel: {
    ...Typography.label,
    color: Colors.text.muted,
    marginBottom: Spacing.xs,
  },
  formulaText: {
    ...Typography.small,
    color: Colors.gold.primary,
    fontFamily: 'monospace',
    lineHeight: 22,
  },

  paramsLabel: {
    ...Typography.label,
    color: Colors.text.muted,
    marginBottom: -Spacing.sm,
  },
  paramsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  paramCard: {
    flex: 1,
    minWidth: 140,
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  paramKey: {
    ...Typography.xs,
    color: Colors.text.muted,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  paramValue: {
    ...Typography.small,
    fontWeight: '700',
    marginBottom: 4,
  },
  paramDesc: {
    ...Typography.xs,
    color: Colors.text.muted,
  },

  exampleBox: {
    backgroundColor: Colors.bg.secondary,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  exampleLabel: {
    ...Typography.label,
    color: Colors.text.muted,
    marginBottom: Spacing.md,
  },
  exampleFlow: {
    gap: Spacing.xs,
  },
  exampleStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  exampleStepNum: {
    ...Typography.xs,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.gold.muted,
    color: Colors.gold.primary,
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '700',
  },
  exampleStepText: {
    ...Typography.xs,
    color: Colors.text.secondary,
    flex: 1,
    lineHeight: 18,
    fontFamily: 'monospace',
  },
  exampleArrow: {
    paddingLeft: Spacing.md,
  },
  exampleArrowText: {
    color: Colors.text.muted,
    fontSize: 12,
  },
  exampleResult: {
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.sm + 2,
    marginTop: Spacing.xs,
  },
  exampleResultText: {
    ...Typography.small,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
});
