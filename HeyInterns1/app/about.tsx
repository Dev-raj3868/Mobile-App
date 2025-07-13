import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Text, Title } from 'react-native-paper';

const About = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Top Banner */}
      <Image
        source={require('../assets/images/banner.jpg')} // Save 1st image as 'banner1.png'
        style={styles.bannerImage}
        resizeMode="cover"
      />

      {/* Section Title */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>About HeyInterns</Title>
        <Text style={styles.description}>
          Welcome to Heyinterns, India’s No.1 career platform, where talent meets opportunity!
        </Text>
      </View>

      {/* Who Are We Section */}
      <View style={[styles.section, styles.whoSection]}>
        <View style={styles.textColumn}>
          <Title style={styles.whoTitle}>Who Are We?</Title>
          <Text style={styles.paragraph}>
            Heyinterns is a platform fueled by technology and a commitment to empowering students across India.
            Our mission is to provide free access to internships that build skills, offer real-world experiences,
            and unlock opportunities to launch successful careers.
          </Text>
          <Text style={styles.paragraph}>
            Imagine a future where every student can explore their passion, gain hands-on exposure,
            and transform their dreams into achievements. A future where students graduate not just with a degree,
            but with the confidence, knowledge, and experience needed to thrive in the professional world.
          </Text>
          <Text style={styles.paragraph}>
            At Heyinterns, we believe talent should never go unnoticed due to financial barriers.
            By offering internships at no cost, we strive to bridge the gap between ambition and opportunity,
            creating a brighter future for every student in India.
          </Text>
          <Text style={styles.paragraph}>
            With Heyinterns, we aim to bridge the gap between talent and opportunity,
            making career aspirations attainable for every student.
          </Text>
        </View>

        <Image
          source={require('../assets/images/about.jpg')} // Save 2nd image as 'about-image.png'
          style={styles.aboutImage}
          resizeMode="contain"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
    backgroundColor: '#fff',
  },
  bannerImage: {
    width: '100%',
    height: 220,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  description: {
    fontSize: 14,
    marginTop: 4,
    color: '#444',
  },
  whoSection: {
    flexDirection: 'column',
  },
  textColumn: {
    marginBottom: 20,
  },
  whoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 10,
  },
  aboutImage: {
    width: '100%',
    height: 300,
    borderRadius: 10,
  },
});

export default About;
