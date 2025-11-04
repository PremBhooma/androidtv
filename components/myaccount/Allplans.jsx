import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Allplans = ({ onBack }) => {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      features: ["Access to limited content", "Standard streaming quality", "Basic support"]
    },
    {
      name: "Premium",
      price: "$9.99/month",
      features: ["Access to all content", "HD streaming", "Priority support", "Offline viewing"]
    },
    {
      name: "Creator",
      price: "Custom",
      features: ["All Premium features", "Revenue sharing", "Analytics dashboard", "Dedicated support"]
    }
  ];

  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Go Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>All Plans</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.mainHeading}>Choose Your Plan</Text>
        
        {plans.map((plan, index) => (
          <View key={index} style={styles.planCard}>
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.planPrice}>{plan.price}</Text>
            <View style={styles.features}>
              {plan.features.map((feature, featureIndex) => (
                <Text key={featureIndex} style={styles.feature}>• {feature}</Text>
              ))}
            </View>
            <TouchableOpacity style={styles.selectButton}>
              <Text style={styles.selectButtonText}>Select Plan</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: { marginRight: 15 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  scrollContent: { padding: 20 },
  mainHeading: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  planCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  planName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  planPrice: {
    color: '#D9D0C4',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  features: {
    marginBottom: 20,
  },
  feature: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
    opacity: 0.9,
  },
  selectButton: {
    backgroundColor: '#7a1717',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Allplans;