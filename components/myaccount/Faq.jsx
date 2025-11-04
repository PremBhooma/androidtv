import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Faq = ({ onBack }) => {
  const faqs = [
    {
      question: "How do I create an account?",
      answer: "Click on the Sign Up button and follow the registration process."
    },
    {
      question: "How does the affiliate model work?",
      answer: "Every viewer becomes a distributor when they purchase a ticket and can earn commissions."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept credit cards, debit cards, and various digital payment methods."
    },
    {
      question: "Can I watch content offline?",
      answer: "Currently, we only support online streaming for security reasons."
    }
  ];

  return (
    <LinearGradient colors={['#000000', '#5B0203']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Go Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>FAQ's</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.mainHeading}>Frequently Asked Questions</Text>
        
        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqItem}>
            <Text style={styles.question}>Q: {faq.question}</Text>
            <Text style={styles.answer}>A: {faq.answer}</Text>
            {index < faqs.length - 1 && <View style={styles.divider} />}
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
  faqItem: { marginBottom: 20 },
  question: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  answer: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22,
    opacity: 0.9,
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginTop: 20,
  },
});

export default Faq;