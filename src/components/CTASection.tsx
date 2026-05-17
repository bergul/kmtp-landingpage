import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Alert,
} from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme/colors';

const { width } = Dimensions.get('window');

interface CTASectionProps {
  onSubmit?: (data: { name: string; company: string; email: string }) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isWide = width >= 768;

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Eksik Bilgi', 'Lütfen adınızı ve e-posta adresinizi girin.');
      return;
    }
    // Basic e-posta format kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Geçersiz E-posta', 'Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setSubmitted(true);
    onSubmit?.({ name: name.trim(), company: company.trim(), email: email.trim() });
  };

  return (
    <View style={styles.container} nativeID="contact">
      <View style={styles.inner}>
        <View style={[styles.layout, isWide && styles.layoutRow]}>
          {/* Left: CTA Copy */}
          <View style={styles.copyArea}>
            <Text style={styles.sectionLabel}>DEMO TALEP ET</Text>
            <Text style={styles.headline}>
              KMTP Trader'ı{'\n'}
              <Text style={styles.headlineAccent}>Canlı Görün</Text>
            </Text>
            <Text style={styles.subtext}>
              Borsa İstanbul KMP piyasasında algoritmik altın ticaretini nasıl otomatize ettiğimizi
              birebir görmek için demo talep edin.
            </Text>

            <View style={styles.benefitsList}>
              {[
                '6 bağımsız strateji motoru canlı demosunu izleyin',
                'OrderBook gerçek zamanlı veri akışını keşfedin',
                'FIX 5.0 SP2 entegrasyon detaylarını inceleyin',
                'Özel gereksinimleriniz için teknik görüşme yapın',
              ].map((b, i) => (
                <View key={i} style={styles.benefitRow}>
                  <Text style={styles.benefitCheck}>✓</Text>
                  <Text style={styles.benefitText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Right: Form */}
          <View style={styles.formCard}>
            {submitted ? (
              <View style={styles.successState}>
                <Text style={styles.successIcon}>🎯</Text>
                <Text style={styles.successTitle}>Demo Talebiniz Alındı</Text>
                <Text style={styles.successDesc}>
                  En kısa sürede sizinle iletişime geçeceğiz.{'\n'}
                  İyi ticaretler!
                </Text>
              </View>
            ) : (
              <>
                <Text style={styles.formTitle}>Demo Talep Formu</Text>
                <View style={styles.fields}>
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Ad Soyad *</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="Ahmet Yılmaz"
                      placeholderTextColor={Colors.text.muted}
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                    />
                  </View>
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Kurum / Firma</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="ABC Yatırım A.Ş."
                      placeholderTextColor={Colors.text.muted}
                      value={company}
                      onChangeText={setCompany}
                    />
                  </View>
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>E-posta *</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="ahmet@sirket.com"
                      placeholderTextColor={Colors.text.muted}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                </View>
                <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                  <Text style={styles.submitText}>Demo Talep Et →</Text>
                </TouchableOpacity>
                <Text style={styles.formNote}>
                  * Bilgileriniz yalnızca demo koordinasyonu için kullanılır.
                </Text>
              </>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.secondary,
    paddingVertical: Spacing.xxxl + Spacing.xl,
    paddingHorizontal: Spacing.xl,
  },
  inner: {
    maxWidth: 1100,
    alignSelf: 'center',
    width: '100%',
  },
  layout: {
    gap: Spacing.xxxl,
  },
  layoutRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  // Copy
  copyArea: {
    flex: 1,
    gap: Spacing.lg,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.gold.primary,
  },
  headline: {
    ...Typography.h1,
    color: Colors.text.primary,
  },
  headlineAccent: {
    color: Colors.gold.primary,
  },
  subtext: {
    ...Typography.body,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  benefitsList: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  benefitCheck: {
    color: Colors.green.primary,
    fontWeight: '700',
    fontSize: 16,
    marginTop: 1,
  },
  benefitText: {
    ...Typography.body,
    color: Colors.text.secondary,
    flex: 1,
    lineHeight: 24,
  },

  // Form
  formCard: {
    flex: 1,
    maxWidth: 440,
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.border.gold,
    borderRadius: Radius.xl,
    padding: Spacing.xxl,
    gap: Spacing.lg,
  },
  formTitle: {
    ...Typography.h3,
    color: Colors.text.primary,
  },
  fields: {
    gap: Spacing.md,
  },
  field: {
    gap: Spacing.xs,
  },
  fieldLabel: {
    ...Typography.small,
    color: Colors.text.secondary,
    fontWeight: '600',
  },
  input: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    color: Colors.text.primary,
    ...Typography.body,
  },
  submitBtn: {
    backgroundColor: Colors.gold.primary,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
  },
  submitText: {
    ...Typography.body,
    color: '#000',
    fontWeight: '700',
  },
  formNote: {
    ...Typography.xs,
    color: Colors.text.muted,
    textAlign: 'center',
  },

  // Success
  successState: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xl,
  },
  successIcon: {
    fontSize: 48,
  },
  successTitle: {
    ...Typography.h3,
    color: Colors.gold.primary,
    textAlign: 'center',
  },
  successDesc: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
