import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { generatePlan } from '../services/api';

export default function GoalFormScreen({ navigation }) {
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!goal || !timeline) return;
    
    setLoading(true);
    try {
      const plan = await generatePlan(goal, timeline);
      navigation.navigate('Plan', { plan });
    } catch (error) {
      console.error(error);
      alert("Error generant el pla. Comprova la connexió amb el backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Quin és el teu objectiu?</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ex: Em vull posar en forma" 
        value={goal}
        onChangeText={setGoal}
      />
      
      <Text style={styles.label}>Quin termini tens?</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ex: 3 mesos" 
        value={timeline}
        onChangeText={setTimeline}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Generar Pla amb IA" onPress={handleSubmit} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  label: {
    fontSize: 18,
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  }
});
