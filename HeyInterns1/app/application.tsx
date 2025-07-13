import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, RadioButton, Text, TextInput } from 'react-native-paper';

export default function Application() {
  const router = useRouter();
  const [reason, setReason] = useState('');
  const [availability, setAvailability] = useState('');

  const handleSubmit = () => {
    if (!reason || !availability) {
      alert('❗ Please complete all fields before submitting.');
      return;
    }

    alert('✅ Application Submitted Successfully!');
    router.push('/home'); // Navigate to home.tsx
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.heading}>📄 Applying for Social Media Marketing</Text>

          <Text style={styles.subText}>
            Your resume • <Text style={styles.editLink}>Update with latest data</Text>
          </Text>

          <Divider style={styles.divider} />

          <Text style={styles.label}>Why should you be hired for this role?</Text>
          <TextInput
            placeholder="Mention relevant skills or past experience for this internship..."
            value={reason}
            onChangeText={setReason}
            mode="outlined"
            multiline
            numberOfLines={5}
            style={styles.input}
            outlineColor="#007AFF"
            activeOutlineColor="#007AFF"
          />

          <Text style={styles.label}>Confirm your availability</Text>
          <RadioButton.Group onValueChange={setAvailability} value={availability}>
            <View style={styles.radioOption}>
              <RadioButton value="immediate" color="#007AFF" />
              <Text>Yes, I am available to join immediately</Text>
            </View>
            <View style={styles.radioOption}>
              <RadioButton value="not_now" color="#007AFF" />
              <Text>No (Please specify your availability)</Text>
            </View>
          </RadioButton.Group>

          <View style={styles.buttonRow}>
            <Button mode="outlined" textColor="#007AFF" onPress={() => router.back()} style={styles.button}>
              Back
            </Button>
            <Button
              mode="contained"
              buttonColor="#007AFF"
              onPress={handleSubmit}
              disabled={!reason || !availability}
              style={styles.button}
            >
              Submit
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F8FF',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    elevation: 4,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 6,
  },
  subText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 16,
  },
  editLink: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  divider: {
    marginVertical: 12,
    backgroundColor: '#007AFF',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
    color: '#007AFF',
  },
  input: {
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    fontSize: 15,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    borderRadius: 6,
    minWidth: 130,
  },
});
