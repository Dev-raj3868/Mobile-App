import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Avatar, Button, Text, TextInput } from 'react-native-paper';

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Avatar.Icon icon="lock" size={60} style={styles.icon} color="white" />
      <Text style={styles.heading}>Change Password</Text>

      <TextInput
        label="Current Password *"
        secureTextEntry={!showPassword}
        right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
        value={currentPassword}
        onChangeText={setCurrentPassword}
        style={styles.input}
      />
      <TextInput
        label="New Password *"
        secureTextEntry={!showPassword}
        right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
        value={newPassword}
        onChangeText={setNewPassword}
        style={styles.input}
      />
      <TextInput
        label="Confirm Password *"
        secureTextEntry={!showPassword}
        right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.input}
      />

      <Button mode="contained" onPress={() => {}} style={styles.button}>
        Update Password
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  input: {
    width: '100%',
    marginBottom: 16,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#001F54',
    width: '100%',
    paddingVertical: 8,
  },
  icon: {
    backgroundColor: '#8e24aa',
  },
});

export default ChangePassword;
