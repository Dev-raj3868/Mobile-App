import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Text, TextInput } from 'react-native-paper';

const DeleteAccount = () => {
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const captchaText = 'mHDa'; // This would usually come from a CAPTCHA service

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Avatar.Icon icon="delete" size={60} style={styles.icon} color="white" />
      <Text style={styles.heading}>Delete Account</Text>

      <TextInput
        label="current password *"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <View style={styles.captchaRow}>
        <View style={styles.captchaBox}>
          <Text style={styles.captchaText}>{captchaText}</Text>
        </View>
        <TextInput
          label="Enter CAPTCHA *"
          value={captchaInput}
          onChangeText={setCaptchaInput}
          style={styles.captchaInput}
        />
      </View>

      <Button mode="contained" onPress={() => {}} style={styles.button}>
        Delete Account Permanently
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
  captchaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  captchaBox: {
    backgroundColor: '#ffeb3b',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 10,
  },
  captchaText: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  captchaInput: {
    flex: 1,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#001F54',
    width: '100%',
    paddingVertical: 8,
  },
  icon: {
    backgroundColor: '#e53935',
  },
});

export default DeleteAccount;
