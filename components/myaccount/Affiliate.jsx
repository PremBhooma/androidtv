import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react-native'; // ✅ Tabler icons

const Affiliate = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* --- Header link --- */}
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>Affiliate Program</Text>
          <Text style={styles.headerLink}>
            Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
            for more information
          </Text>
        </View>

        {/* --- Section 1 --- */}
        <Text style={styles.sectionHeading}>Share & Earn</Text>
        <Text style={styles.sectionSub}>
          The Book My Theatre Way{'\n'}
          Watch. Share. Earn.{'\n'}
          No Signups. No Barriers.{'\n'}
          At Book My Theatre, the moment you watch a film — you become more than
          just a viewer.{'\n'}
          You become a distributor.
        </Text>

        {/* --- Cards --- */}
        {[
          {
            title: 'How It Works?',
            desc: 'Instant Activation: Purchase a film and instantly get affiliate rights. No extra steps.\nGet Your Link: Share your referral link from your dashboard.\nEarn As You Share: Earn 30% of net revenue from each successful referral.',
          },
          {
            title: 'Transparent Earnings',
            desc: 'Payouts Every Quarter: 90% of earnings paid quarterly to your bank account.\nAnnual Bonus: 10% of each quarter’s earnings paid out fully on March 31st each year.',
          },
          {
            title: 'Real-Time Dashboard Access',
            desc: 'Viewers / Distributors: Track purchases, earnings, and referral stats.\nFilmmakers: Monitor ticket sales, language performance, and impact.',
          },
          {
            title: 'Built for Global Impact',
            desc: 'Multilingual film versions\nAvailable worldwide\nScalable, secure real-time infrastructure',
          },
        ].map((item, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 50 },
  headerLink: {
    color: '#fff',
    textAlign: 'right',
    fontSize: 12,
    marginBottom: 10,
  },
  link: {
    color: '#d94b4b',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 5,
  },
  backText: {
    color: '#fff',
    fontSize: 14,
  },
  sectionHeading: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 10,
    marginBottom: 4,
  },
  sectionSub: {
    color: '#fff',
    opacity: 0.9,
    fontSize: 13,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 4,
  },
  sectionBody: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 20,
  },
  sectionDivider: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 14,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#B73A3A',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
  },
  cardDesc: {
    color: '#fff',
    fontSize: 12,
    lineHeight: 18,
  },
});

export default Affiliate;
