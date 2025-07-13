import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Text, TextInput } from 'react-native-paper';

export default function ResumeScreen() {
  const router = useRouter();
  const [education, setEducation] = useState('');
  const [internships, setInternships] = useState('');
  const [trainings, setTrainings] = useState('');
  const [projects, setProjects] = useState('');

  const handleNext = () => {
    if (education || internships || trainings || projects) {
      router.push('/Skills');
    } else {
      alert('Please fill in at least one field.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={styles.stepCircle}>
          <Text style={styles.stepNumber}>1</Text>
        </View>
        <View style={styles.stepLine} />
        <View style={[styles.stepCircle, styles.activeStep]}>
          <Text style={styles.stepNumber}>2</Text>
        </View>
        <View style={styles.stepLine} />
        <View style={styles.stepCircle}>
          <Text style={styles.stepNumber}>3</Text>
        </View>
      </View>

      {/* Resume Form */}
      <Card style={styles.card} elevation={2}>
        <Card.Title title="Step 2: Complete Your Resume" />
        <Card.Content>
          <TextInput
            label="Education"
            value={education}
            onChangeText={setEducation}
            mode="outlined"
            style={styles.input}
            placeholder="e.g. B.Tech in Computer Science"
          />
          <TextInput
            label="Internships"
            value={internships}
            onChangeText={setInternships}
            mode="outlined"
            style={styles.input}
            placeholder="e.g. Web Developer Intern at XYZ"
          />
          <TextInput
            label="Trainings / Courses"
            value={trainings}
            onChangeText={setTrainings}
            mode="outlined"
            style={styles.input}
            placeholder="e.g. React Native Bootcamp"
          />
          <TextInput
            label="Projects"
            value={projects}
            onChangeText={setProjects}
            mode="outlined"
            style={styles.input}
            placeholder="e.g. Portfolio Website, AI Chatbot"
          />

          <Button
            mode="contained"
            onPress={handleNext}
            style={styles.button}
            buttonColor="#001F54"
            textColor="#fff"
            icon="arrow-right"
            contentStyle={{ paddingVertical: 6 }}
          >
            Continue to Skills
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

// Responsive width
const screenWidth = Dimensions.get('window').width;
const maxCardWidth = screenWidth > 500 ? 480 : '100%';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f1f5f9',
    flexGrow: 1,
    alignItems: 'center',
  },
  card: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#fff',
    width: maxCardWidth,
  },
  input: {
    marginVertical: 8,
  },
  button: {
    marginTop: 16,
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
