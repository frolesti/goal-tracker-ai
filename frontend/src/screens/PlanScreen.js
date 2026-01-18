import React from 'react';
import { View, Text, FlatList, StyleSheet, ScrollView } from 'react-native';

export default function PlanScreen({ route }) {
  const { plan } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>El teu Pla</Text>
      <Text style={styles.summary}>{plan.goal_summary}</Text>
      
      {plan.advice && (
        <View style={styles.adviceBox}>
          <Text style={styles.adviceText}>💡 {plan.advice}</Text>
        </View>
      )}

      <Text style={styles.subtitle}>Accions Diàries:</Text>
      
      {plan.actions.map((item) => (
        <View key={item.day} style={styles.card}>
          <Text style={styles.day}>Dia {item.day}</Text>
          <Text style={styles.taskTitle}>{item.title}</Text>
          <Text>{item.description}</Text>
          <Text style={styles.duration}>🕒 {item.estimated_duration}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  summary: {
    fontSize: 16,
    marginBottom: 20,
    fontStyle: 'italic',
  },
  adviceBox: {
    backgroundColor: '#e6f7ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  adviceText: {
    color: '#0050b3',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  day: {
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  duration: {
    marginTop: 10,
    color: '#888',
    fontSize: 12,
  }
});
