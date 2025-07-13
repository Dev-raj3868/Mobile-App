// app/index.tsx
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { TextInput, Button, Text, Divider } from 'react-native-paper';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useRouter } from 'expo-router';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();

  const [userType, setUserType] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: '980166204845-qnd6cmdua5hv1k3mv61gnha3r1tr5pb2.apps.googleusercontent.com',
    androidClientId: '980166204845-g53ofssh479t5r11sghrqkdkcfb7qot4.apps.googleusercontent.com',
  });

  useEffect(() => {
    if (response?.type === 'success') {
      router.replace('/Profile');
    }
  }, [response]);

  const handleLogin = () => {
    if (email && password.length >= 6) {
      router.replace('/Profile');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <View style={styles.container}>
      {/* Navbar with logo */}
      <View style={styles.navbar}>
        <Image source={require('../assets/images/logo.jpg')} style={styles.logo} resizeMode="contain" />
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity onPress={() => setUserType('student')}>
          <Text style={[styles.tab, userType === 'student' && styles.activeTab]}>
            Login
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setUserType('employer')}>
          <Text style={[styles.tab, userType === 'employer' && styles.inactiveTab]}>
            Register
          </Text>
        </TouchableOpacity>
      </View>

      {/* Google Sign-In Button */}
      <Button
        icon="google"
        mode="contained"
        buttonColor="#000"
        textColor="#fff"
        style={styles.googleButton}
        onPress={() => promptAsync()}
      >
        Continue with Google
      </Button>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <Divider style={{ flex: 1 }} />
        <Text style={styles.orText}>--------------or---------------</Text>
        <Divider style={{ flex: 1 }} />
      </View>

      {/* Email and Password Inputs */}
      <TextInput
        label="Email"
        mode="outlined"
        placeholder="email@example.com"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <TextInput
        label="Password"
        mode="outlined"
        placeholder="must be at least 6 characters"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        right={
          <TextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        style={styles.input}
      />

      {/* Forgot Password */}
      <TouchableOpacity onPress={() => alert('Forgot Password')}>
        <Text style={styles.forgotPassword}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <Button
        mode="contained"
        buttonColor="#001f5f"
        onPress={handleLogin}
        style={styles.loginButton}
      >
        Login
      </Button>

      {/* Footer Text */}
      <Text style={styles.footerText}>
        New to HeyInterns? Register</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  navbar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#001f5f',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  logo: {
    width: 160,
    height: 40,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  tab: {
    fontSize: 16,
    marginHorizontal: 20,
    paddingBottom: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#001f5f',
    fontWeight: 'bold',
    color: '#001f5f',
  },
  inactiveTab: {
    color: 'gray',
  },
  googleButton: {
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  orText: {
    fontSize: 20,
    marginHorizontal: 8,
    color: 'black',
  },
  input: {
    marginBottom: 12,
  },
  forgotPassword: {
    color: '#1a73e8',
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  loginButton: {
    marginBottom: 16,
  },
  footerText: {
    textAlign: 'center',
    color: 'black',
    fontSize: 18,
  },
  link: {
    color: '#1a73e8',
  },
});
