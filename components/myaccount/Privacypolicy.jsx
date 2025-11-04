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

const Privacypolicy = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* === Top link === */}
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>Privacy Policy</Text>
          <Text style={styles.headerLink}>
            Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
            for more information
          </Text>
        </View>

        {/* === Section 1 === */}
        <Text style={styles.sectionTitle}>1. Data Collection</Text>
        <Text style={styles.sectionBody}>
          We collect only essential user information (e.g., email, phone number)
          for account setup and transactions.{'\n'}
          We do not collect unnecessary personal data.
        </Text>

        {/* === Section 2 === */}
        <Text style={styles.sectionTitle}>2. Data Usage</Text>
        <Text style={styles.sectionBody}>
          Process transactions{'\n'}
          Provide customer support{'\n'}
          Enhance user experience{'\n'}
          Comply with legal obligations
        </Text>

        {/* === Section 3 === */}
        <Text style={styles.sectionTitle}>3. Security</Text>
        <Text style={styles.sectionBody}>
          We do not sell or share personal data with third parties for
          marketing.{'\n'}
          Data may be shared with trusted partners only for service delivery
          (e.g., payment processing)
        </Text>

        {/* === Section 4 === */}
        <Text style={styles.sectionTitle}>4. Your Rights</Text>
        <Text style={styles.sectionBody}>
          We do not sell or share personal data with third parties for
          marketing.{'\n'}
          Data may be shared with trusted partners only for service delivery
          (e.g., payment processing)
        </Text>

        {/* === Section 5 === */}
        <Text style={styles.sectionTitle}>5. Cookies</Text>
        <Text style={styles.sectionBody}>
          We use cookies to optimize performance.{'\n'}
          Users may choose to block cookies in browser settings.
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

export default Privacypolicy;
