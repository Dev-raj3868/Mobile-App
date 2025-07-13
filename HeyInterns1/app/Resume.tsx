import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Text, TextInput, useTheme } from 'react-native-paper';

const Navbar = () => {
  return (
    <View style={navbarStyles.navbar}>
      <Text style={navbarStyles.logo}>
        <Text style={{ color: '#00A3FF', fontWeight: 'bold' }}>Hey</Text>
        <Text style={{ color: '#fff' }}>Interns</Text>
      </Text>
      <View style={navbarStyles.navLinks}>
        <Text style={navbarStyles.link}>Internships</Text>
        <Text style={navbarStyles.link}>My Applications</Text>
        <View style={navbarStyles.profileCircle}>
          <Text style={navbarStyles.profileInitial}>D</Text>
        </View>
      </View>
    </View>
  );
};

export default function ResumeScreen() {
  const router = useRouter();
  const theme = useTheme();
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
    <>
      <Navbar />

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
    </>
  );
}

// Responsive width based on screen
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

const navbarStyles = StyleSheet.create({
  navbar: {
    backgroundColor: '#001F54',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  logo: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  link: {
    color: '#fff',
    marginHorizontal: 8,
    fontSize: 14,
  },
  profileCircle: {
    backgroundColor: '#fff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  profileInitial: {
    fontWeight: 'bold',
    color: '#001F54',
  },
});
