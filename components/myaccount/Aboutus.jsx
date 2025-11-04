import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { IconArrowLeft } from '@tabler/icons-react-native';

const Aboutus = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}

        {/* === Title === */}
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>About Us</Text>
          <Text style={styles.headerLink}>
            Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
            for more information
          </Text>
        </View>

        {/* Existing About Us Content */}
        <Text style={styles.sectionHeading}>1. Data Collection</Text>
        <Text style={styles.sectionSub}>
          More Than a Platform. A Global Stage for Stories That Matter.
        </Text>

        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.sectionBody}>
          To empower independent filmmakers, elevate global cinema, and give
          every user a voice and a stake in the stories they love.
        </Text>

        <Text style={styles.sectionDivider}>What Makes Us Different</Text>

        {[
          {
            title: 'For Creators, By a Creator',
            desc: 'Founded by an award-winning independent filmmaker who knows the struggle of being unheard.',
          },
          {
            title: 'Built-in Affiliate Model',
            desc: 'Every viewer becomes a distributor the moment they purchase a ticket.',
          },
          {
            title: 'Smart, Transparent, and Fair',
            desc: 'Revenue shares, real-time wallets, no subscriptions, and region-based pricing.',
          },
          {
            title: 'Multi-Language, Multi-Talent, One Vision',
            desc: 'We celebrate cultural diversity across regions and industries under a single platform.',
          },
        ].map((item, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
          </View>
        ))}

        {/* New Extended Content */}
        <View style={styles.dividerFull} />

        <Text style={styles.mainHeading}>Why It Matters</Text>

        <Text style={styles.bodyText}>
          We're not here to compete with the giants.{'\n'}
          We're here to change the rules.
        </Text>

        <Text style={styles.bodyText}>
          Because talent isn't exclusive.{'\n'}
          Opportunity shouldn't be either.
        </Text>

        <Text style={styles.italicText}>
          This is for the dreamers who edit in silence, the writers who rewrite
          until dawn, and the filmmakers who fight for every frame.
        </Text>

        <View style={styles.dividerFull} />

        <Text style={styles.sectionHeading}>From the Founder</Text>

        <Text style={styles.quoteText}>
          "I didn't create Book My Theatre because I had a plan. I created it
          because I had no choice. I realized how broken the system is for real
          creators. This platform is for everyone who believes that stories are
          not made in studios — they're made in hearts.
          {'\n\n'}
          I'm not asking you to believe in me. I'm asking you to believe in the
          power of your own story."
        </Text>

        <Text style={styles.signature}>
          — Saga Reddy Thumma{'\n'}
          Founder & CEO
        </Text>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 20,
  },
  backText: {
    color: '#fff',
    fontSize: 14,
  },
  pageTitle: {
    color: '#d94b4b',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLink: {
    color: '#fff',
    textAlign: 'right',
    fontSize: 12,
  },
  link: {
    color: '#d94b4b',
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
  dividerFull: {
    height: 1,
    backgroundColor: '#fff',
    marginVertical: 30,
    opacity: 0.3,
  },
  mainHeading: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 32,
  },
  bodyText: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 20,
    textAlign: 'center',
  },
  italicText: {
    color: '#fff',
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 22,
    marginTop: 15,
    marginBottom: 30,
    textAlign: 'center',
    opacity: 0.9,
  },
  quoteText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 25,
    textAlign: 'center',
    opacity: 0.9,
  },
  signature: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.9,
  },
});

export default Aboutus;
