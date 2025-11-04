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

const Devicedetails = ({ onBack }) => {
  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* === Top right link === */}
        <View style={styles.headerRow}>
          <Text style={styles.pageTitle}>Device Details</Text>
          <Text style={styles.headerLink}>
            Visit <Text style={styles.link}>https://uat.bookmytheatre.com</Text>{' '}
            for more information
          </Text>
        </View>

        {/* === Content === */}
        <View style={{ marginTop: 10 }}>
          <Text style={styles.subTitle}>ESN</Text>
          <Text style={styles.subContent}>
            Electronic Serial Number Nj jdduhjfufhnviuvii9weudnc vn vmvkvnvmn hj
            cffghjkkdjdkkldkncjc37489defdefdmnlnclndlnlnklncdncl
          </Text>

          <Text style={styles.subTitle}>Software Version</Text>
          <Text style={styles.subContent}>0.121.97</Text>

          <Text style={styles.subTitle}>Book my Theater Version</Text>
          <Text style={styles.subContent}>0.0012.3</Text>

          <Text style={styles.subTitle}>DNS Servers</Text>
          <Text style={styles.subContent}>192.185.0.1</Text>

          <Text style={styles.subTitle}>Chick your network</Text>
          <Text style={styles.subContent}>
            Test your internet connection for any problems that might prevent
            you from using book my theater
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 50 },
  logo: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 14,
    textAlign: 'left',
    marginBottom: 5,
  },
  headerLink: {
    color: '#fff',
    textAlign: 'right',
    fontSize: 12,
    marginBottom: 10,
  },
  link: { color: '#d94b4b' },
  pageTitle: {
    color: '#d94b4b',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 20,
  },
  backText: { color: '#fff', fontSize: 14 },
  subTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 2,
    marginTop: 10,
  },
  subContent: {
    color: '#d6d6d6',
    fontSize: 12.5,
    lineHeight: 19,
    marginBottom: 6,
  },
});

export default Devicedetails;
