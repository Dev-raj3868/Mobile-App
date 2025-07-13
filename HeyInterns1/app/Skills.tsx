import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text as RNText, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Text, TextInput } from 'react-native-paper';

function Navbar() {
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
}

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

export default function SkillsScreen() {
  const router = useRouter();
  const [industry, setIndustry] = useState('');
  const [skills, setSkills] = useState('');

  const handleSubmit = () => {
    if (industry.trim() && skills.trim()) {
      router.replace('/Success');
    } else {
      alert('Please enter both industry and skills.');
    }
  };

  return (
    <>
      <Navbar />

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

        {/* Resume Card */}
        <Card style={styles.card}>
          <Card.Title title="Step 3: Skills & Preferences" />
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
    </>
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
