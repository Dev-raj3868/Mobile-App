import { useRouter } from 'expo-router';
import React from 'react';
import { Text as RNText, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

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

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <>
      <Navbar />

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={[styles.stepCircle, styles.completedStep]}>
          <RNText style={styles.stepNumber}>1</RNText>
        </View>
        <View style={styles.stepLine} />
        <View style={[styles.stepCircle, styles.completedStep]}>
          <RNText style={styles.stepNumber}>2</RNText>
        </View>
        <View style={styles.stepLine} />
        <View style={[styles.stepCircle, styles.completedStep]}>
          <RNText style={styles.stepNumber}>3</RNText>
        </View>
      </View>

      <View style={styles.container}>
        <Text style={styles.emoji}>🎉</Text>
        <Text variant="headlineSmall" style={styles.text}>
          Congratulations!
        </Text>
        <Text variant="bodyMedium" style={styles.subtext}>
          You've successfully completed the onboarding.
        </Text>
        <Button
          mode="contained"
          onPress={() => router.replace('/home')}
          buttonColor="#001F54"
          textColor="#fff"
          style={styles.button}
          icon="briefcase"
        >
          View Internships
        </Button>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff',
  },
  emoji: {
    fontSize: 80, marginBottom: 20,
  },
  text: {
    textAlign: 'center', marginBottom: 10,
  },
  subtext: {
    textAlign: 'center', marginBottom: 20, color: '#666',
  },
  button: {
    borderRadius: 8,
    marginTop: 12,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedStep: {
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
