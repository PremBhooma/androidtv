import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { IconArrowLeft } from '@tabler/icons-react-native';

const Terms = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* === Top link === */}
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>Term & Conditions</Text>
          <Text style={styles.headerLink}>
            Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
            for more information
          </Text>
        </View>

        {/* === Section 1 === */}
        <Text style={styles.sectionTitle}>1. Definitions</Text>
        <Text style={styles.sectionBody}>
          Platform: Refers to the Book My Theatre website, applications,
          services, and technologies.{'\n'}
          User: Anyone accessing or using the platform, including viewers and
          affiliates.{'\n'}
          Filmmaker: A content creator submitting films or trailers.{'\n'}
          Affiliate: A user who shares films via referral links and earns from
          successful referrals.{'\n'}
          Net Revenue: Gross income after deducting applicable taxes, platform
          fees, and transaction costs.
        </Text>

        {/* === Section 2 === */}
        <Text style={styles.sectionTitle}>2. Platform Use</Text>
        <Text style={styles.sectionBody}>
          Users must be 18 years or older, or use the platform under the
          supervision of a parent or guardian.{'\n'}
          Users agree not to use the platform for illegal activity, fraud, or
          copyright violations.{'\n'}
          Book My Theatre may suspend or terminate any account found to violate
          these rules.
        </Text>

        {/* === Section 3 === */}
        <Text style={styles.sectionTitle}>
          3. Intellectual Property & Anti-Cloning Policy
        </Text>
        <Text style={styles.sectionBody}>
          Users must be 18 years or older, or use the platform under the
          supervision of a parent or guardian.{'\n'}
          Users agree not to use the platform for illegal activity, fraud, or
          copyright violations.{'\n'}
          Book My Theatre may suspend or terminate any account found to violate
          these rules.
        </Text>

        {/* === Section 4 === */}
        <Text style={styles.sectionTitle}>4. User Responsibilities</Text>
        <Text style={styles.sectionBody}>
          Users are responsible for maintaining the confidentiality of their
          account information and password.{'\n'}
          Users must promptly notify Book My Theatre of any unauthorized use of
          their account or any other breach of security.
        </Text>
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
    color: '#d94b4b',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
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
  sectionTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14.5,
    marginBottom: 4,
    marginTop: 10,
  },
  sectionBody: {
    color: '#d6d6d6',
    fontSize: 12.5,
    lineHeight: 20,
    marginBottom: 12,
  },
});

export default Terms;