import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Text, Title } from 'react-native-paper';

const Contact = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Banner */}
      <Image
        source={require('../assets/images/contactbanner.jpg')} // Replace with actual banner path
        style={styles.banner}
        resizeMode="contain"
      />

      {/* Main Heading */}
      <Text style={styles.contactTitle}>Connect With Heyinterns</Text>
      <Text style={styles.description}>
        At HeyInterns, we are committed to fostering a trusted and reliable ecosystem for companies and interns alike.
        This policy outlines the guidelines and expectations for companies using our platform.
      </Text>

      <View style={styles.separator} />

      {/* Contact Card */}
      <View style={styles.card}>
        <Title style={styles.cardTitle}>Quick Contact</Title>
        <Text style={styles.cardText}>
          If you have any questions simply use the following contact details.
        </Text>

        {/* Email Row */}
        <View style={styles.row}>
          <Avatar.Icon icon="map-marker" size={32} style={styles.icon} />
          <Avatar.Icon icon="email" size={32} style={styles.icon} />
          <Text style={styles.emailLabel}>EMAIL:</Text>
          <Text style={styles.email}>support@heyinterns.com</Text>
        </View>

        <View style={styles.line} />

        {/* Social Media Buttons */}
        <View style={styles.socialRow}>
          <Button
            icon="youtube"
            mode="contained"
            buttonColor="#ff0000"
            style={styles.socialButton}
            onPress={() => Linking.openURL('https://www.youtube.com/@HeyInternsOfficial')}
          >
            {" "}
          </Button>

          <Button
            icon="twitter"
            mode="contained"
            buttonColor="#1da1f2"
            style={styles.socialButton}
            onPress={() => Linking.openURL('https://x.com/heyinterns')}
          >
            {" "}
          </Button>

          <Button
            icon="linkedin"
            mode="contained"
            buttonColor="#0077b5"
            style={styles.socialButton}
            onPress={() => Linking.openURL('https://www.linkedin.com/company/heyinterns/')}
          >
            {" "}
          </Button>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 60,
    backgroundColor: '#fff',
  },
  banner: {
    width: '100%',
    height: 160,
    marginBottom: 10,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  description: {
    textAlign: 'center',
    fontSize: 14,
    paddingHorizontal: 20,
    color: '#555',
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginVertical: 16,
    marginHorizontal: 40,
  },
  card: {
    backgroundColor: '#fafafa',
    marginHorizontal: 20,
    borderRadius: 8,
    padding: 20,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  icon: {
    backgroundColor: '#e0f0ff',
    marginRight: 6,
  },
  emailLabel: {
    fontWeight: 'bold',
    fontSize: 14,
    marginRight: 4,
  },
  email: {
    color: '#007bff',
    fontSize: 14,
  },
  line: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialButton: {
    marginHorizontal: 6,
    borderRadius: 6,
    minWidth: 48,
  },
});

export default Contact;
