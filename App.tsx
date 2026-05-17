import React, { useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { Header } from './src/components/Header';
import { HeroSection } from './src/components/HeroSection';
import { FeaturesSection } from './src/components/FeaturesSection';
import { StrategiesSection } from './src/components/StrategiesSection';
import { ArchitectureSection } from './src/components/ArchitectureSection';
import { SecuritySection } from './src/components/SecuritySection';
import { CTASection } from './src/components/CTASection';
import { Footer } from './src/components/Footer';
import { Colors } from './src/theme/colors';

export default function App() {
  const scrollRef = useRef<ScrollView>(null);

  const scrollToContact = () => {
    if (Platform.OS === 'web') {
      const el = document.querySelector('#contact');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg.primary} />
      <Header onCTAPress={scrollToContact} />
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection onDemoPress={scrollToContact} />
        <FeaturesSection />
        <StrategiesSection />
        <ArchitectureSection />
        <SecuritySection />
        <CTASection />
        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
