import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { IconArrowLeft } from '@tabler/icons-react-native';

const Contactus = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>Contact Us</Text>
        </View>

        <View style={styles.contentContainer}>
          {/* Left Column */}
          <View style={styles.leftColumn}>
            <Text style={styles.leftHeading}>Get in Touch with Book My Theatre</Text>
            <Text style={styles.leftText}>
              At Book My Theatre, we’re here to help you reach your learning goals with personalized support. Contact us today to start your journey toward success!
            </Text>
          </View>

          {/* Right Column */}
          <View style={styles.rightColumn}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Customer Support</Text>
              <Text style={styles.sectionText}>
                Email: support@bookmytheatre.com{'\n'}
                Phone: +1-555-0123{'\n'}
                Hours: 24/7
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Business Inquiries</Text>
              <Text style={styles.sectionText}>
                Email: business@bookmytheatre.com{'\n'}
                Phone: +1-555-0124
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Technical Support</Text>
              <Text style={styles.sectionText}>
                Email: tech@bookmytheatre.com{'\n'}
                Response Time: Within 24 hours
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  pageTitle: {
    color: '#d94b4b',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  scrollContent: { 
    padding: 20,
    flexGrow: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  leftColumn: {
    width: '45%',
  },
  rightColumn: {
    width: '48%',
  },
  leftHeading: {
    color: '#d94b4b',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    lineHeight: 30,
  },
  leftText: {
    color: '#d6d6d6',
    fontSize: 15,
    lineHeight: 22,
  },
  section: { 
    marginBottom: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 8,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionText: {
    color: '#d6d6d6',
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.9,
  },
});

export default Contactus;