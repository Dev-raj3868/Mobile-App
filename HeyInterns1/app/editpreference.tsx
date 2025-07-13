import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text as RNText, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';

export default function PreferenceScreen() {
  const router = useRouter();
  const [industry, setIndustry] = useState('');
  const [skills, setSkills] = useState('');

  const handleSubmit = () => {
    if (industry.trim() && skills.trim()) {
      router.replace('/Success'); // Navigate to success page
    } else {
      alert('Please enter both industry and skills.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={styles.stepCircle}>
          <RNText style={styles.stepNumber}>1</RNText>
        </View>
        <View style={styles.stepLine} />
        <View style={styles.stepCircle}>
          <RNText style={styles.stepNumber}>2</RNText>
        </View>
        <View style={styles.stepLine} />
        <View style={[styles.stepCircle, styles.activeStep]}>
          <RNText style={styles.stepNumber}>3</RNText>
        </View>
      </View>

      {/* Preference Form Card */}
      <Card style={styles.card}>
        <Card.Title title="Edit Preferences" />
        <Card.Content>
          <TextInput
            label="Area/Industry of Interest"
            placeholder="e.g. Mobile App Development"
            value={industry}
            onChangeText={setIndustry}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Add Your Skills"
            placeholder="e.g. React Native, Firebase"
            value={skills}
            onChangeText={setSkills}
            mode="outlined"
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={handleSubmit}
            style={styles.button}
            buttonColor="#001F54"
            textColor="#fff"
            icon="check"
          >
            Submit
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f1f5f9',
  },
  card: {
    padding: 16,
    borderRadius: 12,
  },
  input: {
    marginVertical: 10,
  },
  button: {
    marginTop: 20,
    borderRadius: 8,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeStep: {
    backgroundColor: '#001F54',
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: '#ccc',
  },
  stepNumber: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
