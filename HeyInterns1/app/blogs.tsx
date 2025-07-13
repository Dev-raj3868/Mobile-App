import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, View, SafeAreaView } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

const blogPosts = [
  {
    title: 'Build Your Brand: Personal Branding Internships',
    intro: 'You’re not “just a student” anymore. In 2025, every student can be a...',
    image: require('../assets/images/imapersonalbranding.jpg'),
  },
  {
    title: 'Green Internships 2025: The Rise Of Eco-Friendly Careers',
    intro: 'With climate change at the center of global discourse, more students...',
    image: require('../assets/images/greeninternships.jpg'),
  },
  {
    title: 'AI–Powered Internships: The Future Of Work',
    intro: 'In 2025, internships are no longer about fetching coffee or data...',
    image: require('../assets/images/aiinternship.jpg'),
  },
  {
    title: 'Turning Internship Experiences Into Employment',
    intro: 'Internships are more than just opportunities to work temporarily for...',
    image: require('../assets/images/experiencetojob.jpg'),
  },
  {
    title: 'Remote Internships: A New Era In Career Development',
    intro: 'With the rise of digital platforms and hybrid work cultures...',
    image: require('../assets/images/remoteinternship.jpg'),
  },
  {
    title: 'Unlocking Industry Exposure: Why Internships Matter',
    intro: 'Internships have long been considered stepping stones toward full-time...',
    image: require('../assets/images/industryexposure.jpg'),
  },
];

const screenWidth = Dimensions.get('window').width;

const Blogs = () => {
  const isLargeScreen = screenWidth >= 600;
  const cardWidth = isLargeScreen ? screenWidth / 2 - 24 : screenWidth - 24;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('../assets/images/banner.jpg')}
          style={styles.banner}
          resizeMode="cover"
        />

        <Text style={styles.title}>HeyInterns Blog</Text>

        <View style={styles.grid}>
          {blogPosts.map((post, index) => (
            <Card key={index} style={[styles.card, { width: cardWidth }]} elevation={2}>
              <Card.Cover source={post.image} style={styles.cardImage} />
              <Card.Content>
                <Text style={styles.cardTitle}>{post.title}</Text>
                <Text style={styles.cardIntro}>Introduction: {post.intro}</Text>
              </Card.Content>
              <Card.Actions>
                <Button>Read More</Button>
              </Card.Actions>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 80, // Space for bottom navigation
  },
  banner: {
    width: '100%',
    height: undefined,
    aspectRatio: 2.5,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 12,
    color: '#0057e7',
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  card: {
    margin: 8,
    borderRadius: 12,
  },
  cardImage: {
    height: undefined,
    aspectRatio: 16 / 9,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 6,
  },
  cardIntro: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
  },
});

export default Blogs;
