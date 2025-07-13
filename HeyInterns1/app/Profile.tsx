import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Chip, Text, TextInput } from 'react-native-paper';

const { width } = Dimensions.get('window');

// Navbar Component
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

const ProfileScreen = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [gender, setGender] = useState('');
  const [workMode, setWorkMode] = useState('');
  const [profession, setProfession] = useState('');
  const [location, setLocation] = useState('');
  const [languages, setLanguages] = useState('');

  const handleNext = () => {
    if (name && email && mobile) {
      router.push('/Resume');
    } else {
      alert('Please fill all required fields');
    }
  };

  return (
    <>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text variant="titleLarge" style={styles.title}>
          Step 1: Complete your profile
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[styles.stepCircle, styles.activeStep]}>
            <Text style={styles.stepNumber}>1</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepCircle}>
            <Text style={styles.stepNumber}>2</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepCircle}>
            <Text style={styles.stepNumber}>3</Text>
          </View>
        </View>

        {/* Form Fields */}
        <TextInput
          label="Name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          keyboardType="email-address"
          style={styles.input}
        />
        <TextInput
          label="Mobile Number"
          value={mobile}
          onChangeText={setMobile}
          mode="outlined"
          keyboardType="phone-pad"
          style={styles.input}
        />

        {/* Gender */}
        <Text variant="titleMedium" style={styles.sectionTitle}>Gender</Text>
        <View style={styles.chipGroup}>
          <Chip
            icon={() => <FontAwesome5 name="male" size={16} />}
            selected={gender === 'Male'}
            onPress={() => setGender('Male')}
            style={[styles.chip, gender === 'Male' && styles.chipSelected]}
            textStyle={gender === 'Male' && styles.chipTextSelected}
          >
            Male
          </Chip>
          <Chip
            icon={() => <FontAwesome5 name="female" size={16} />}
            selected={gender === 'Female'}
            onPress={() => setGender('Female')}
            style={[styles.chip, gender === 'Female' && styles.chipSelected]}
            textStyle={gender === 'Female' && styles.chipTextSelected}
          >
            Female
          </Chip>
          <Chip
            icon={() => <MaterialCommunityIcons name="gender-transgender" size={16} />}
            selected={gender === 'Other'}
            onPress={() => setGender('Other')}
            style={[styles.chip, gender === 'Other' && styles.chipSelected]}
            textStyle={gender === 'Other' && styles.chipTextSelected}
          >
            Other
          </Chip>
        </View>

        {/* Work Mode */}
        <Text variant="titleMedium" style={styles.sectionTitle}>Work Mode</Text>
        <View style={styles.chipGroup}>
          {['Office', 'Remote'].map((mode) => (
            <Chip
              key={mode}
              selected={workMode === mode}
              onPress={() => setWorkMode(mode)}
              style={[styles.chip, workMode === mode && styles.chipSelected]}
              textStyle={workMode === mode && styles.chipTextSelected}
            >
              {mode}
            </Chip>
          ))}
        </View>

        {/* Profession */}
        <Text variant="titleMedium" style={styles.sectionTitle}>Profession</Text>
        <View style={styles.chipGroup}>
          {['Fresher', 'Student', 'Professional'].map((role) => (
            <Chip
              key={role}
              selected={profession === role}
              onPress={() => setProfession(role)}
              style={[styles.chip, profession === role && styles.chipSelected]}
              textStyle={profession === role && styles.chipTextSelected}
            >
              {role}
            </Chip>
          ))}
        </View>

        <TextInput
          label="Location"
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Languages Known"
          value={languages}
          onChangeText={setLanguages}
          mode="outlined"
          style={styles.input}
        />

        <Button
          mode="contained"
          onPress={handleNext}
          icon="content-save"
          buttonColor="#001F54"
          textColor="#fff"
          style={styles.button}
        >
          Save & Continue
        </Button>
      </ScrollView>
    </>
  );
};

export default ProfileScreen;

// === Styles ===

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 80,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  input: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginTop: 16,
    fontWeight: '600',
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  chip: {
    borderRadius: 20,
  },
  chipSelected: {
    backgroundColor: '#001F54',
  },
  chipTextSelected: {
    color: '#fff',
  },
  button: {
    marginTop: 24,
    borderRadius: 6,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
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
