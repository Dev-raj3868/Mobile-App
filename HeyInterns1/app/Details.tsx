import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // ✅ import router
import React from 'react';
import { ImageBackground, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Divider, Text } from 'react-native-paper';

  const router = useRouter(); // ✅ use router hook

export default function Details() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.overlay}>
                <Text style={styles.bannerTitle}>Business Development Intern</Text>
                <Text style={styles.bannerSubtitle}>CashBook : UPI Wallets For Employees</Text>
            </View>
            {/* 🔷 Full-screen banner image with overlay text */}
            <ImageBackground
                source={require('../assets/images/contactbanner.jpg')} // Replace with actual banner path
                style={styles.banner}
                resizeMode="cover"
            >

            </ImageBackground>

            {/* Internship Details */}
            <Card style={styles.headerCard}>
                <Card.Content>
                    <View style={styles.iconRow}>
                        <MaterialIcons name="location-on" size={16} color="#007AFF" />
                        <Text>Office</Text>
                        <MaterialIcons name="calendar-today" size={16} color="#007AFF" />
                        <Text>3 Months</Text>
                        <MaterialIcons name="currency-rupee" size={16} color="#007AFF" />
                        <Text>5000 / Month</Text>
                        <MaterialIcons name="event" size={16} color="#007AFF" />
                        <Text>Start: 03 Jul, 2025</Text>
                    </View>
                </Card.Content>
            </Card>

            {/* Company Info */}
            <Card style={styles.sectionCard}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>CashBook : UPI Wallets For Employees</Text>
                    <Chip icon="check-circle" style={styles.chip}>Actively Hiring</Chip>
                    <View style={styles.infoBlock}>
                        <MaterialIcons name="location-city" size={18} />
                        <Text>Bangalore</Text>
                    </View>
                    <View style={styles.infoBlock}>
                        <MaterialCommunityIcons name="currency-inr" size={18} />
                        <Text>5000 Monthly</Text>
                    </View>
                    <View style={styles.infoBlock}>
                        <MaterialIcons name="person" size={18} />
                        <Text>2 Vacancies</Text>
                    </View>
                </Card.Content>
            </Card>

            {/* Description */}
            <Card style={styles.sectionCard}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>About The Internship</Text>
                    <Text>
                        Hi everyone!{"\n\n"}
                        We're expanding our team at CashBook, and looking for a motivated individual to join us in a Business Development role.
                    </Text>
                    <Divider style={{ marginVertical: 10 }} />
                    <Text>📍 Location: Bangalore (Onsite)</Text>
                    <Text>💰 Stipend: ₹20,000/month</Text>
                    <Text>📅 Duration: 2 months (Internship) → PPO based on performance {"\n"}</Text>
                    <Text>About CashBook {"\n\n"} </Text>
                    <Text> CashBook helps small and mid-size businesses across India track, approve, and settle employee expenses in one simple UPI-powered wallet. By automating petty-cash reconciliations and accounting, we free entrepreneurs to focus on growth - not paperwork. {"\n\n"}</Text>
                    <Text>Why this role matters {"\n\n"}</Text>
                    <Text>As a Business Development Intern, you’ll be at the frontlines helping businesses adopt a smarter way to manage expenses. You’ll play a key role in understanding customer needs, explaining product benefits, and ensuring smooth onboarding. Your contribution directly impacts user satisfaction, product adoption, and business growth - making this a great launchpad for your career.{"\n\n"} </Text>
                    <Text>Who are we looking for? </Text>
                    <Text>✅ 6 months to 1 year of experience in sales or client-facing roles</Text>
                    <Text>✅ Strong communication skills (English & Hindi) </Text>
                    <Text>✅ A go-getter with a customer-first attitude</Text>
                    <Text>✅ Quick learner and team player {"\n\n"} </Text>
                    <Text>What’s the role about? </Text>
                    <Text>For the first 2 months, you'll work closely with our team to understand our product and processes while handling client interactions and demos.{"\n\n"} </Text>
                    <Text>If you perform well, we’ll roll out a Pre-Placement Offer (PPO) for a full-time position. </Text>
                    <Text>If you've worked in similar roles before or handled key projects that showcase your capabilities, feel free to share them as a short presentation or summary. You can email them directly to us at careers@cashbook.in -we'll get in touch for a quick interview round.{"\n\n"} </Text>
                </Card.Content>
            </Card>

            {/* Skills */}
            <Card style={styles.sectionCard}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Skill(s) Required</Text>
                    <View style={styles.chipGroup}>
                        <Chip style={styles.skillChip}>Communication</Chip>
                        <Chip style={styles.skillChip}>Presentation Skills</Chip>
                        <Chip style={styles.skillChip}>Negotiation Skills</Chip>
                    </View>
                </Card.Content>
            </Card>

            {/* Who Can Apply */}
            <Card style={styles.sectionCard}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Who Can Apply</Text>
                    <Text>• Ability to understand functional and non-functional requirements</Text>
                    <Text>• Experience with required skills</Text>
                    <Text>• Must be available to join immediately</Text>
                </Card.Content>
            </Card>

            {/* How To Apply */}
            <Card style={styles.sectionCard}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>How To Apply</Text>
                    <Text>✅ Keep your resume updated</Text>
                    <Text>✅ Click the "Apply" Button</Text>
                    <Text>✅ Fill out the application form</Text>
                    <Text>✅ Submit your application</Text>
                </Card.Content>
            </Card>

             {/* ✅ Apply Button */}
      <Button
        mode="contained"
        style={styles.applyButton}
        onPress={() => router.push('/application')} // ✅ push to application.tsx
      >
        Apply On Company Site
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        paddingBottom: 100,
    },
    banner: {
        height: 220,
        width: '100%',
        justifyContent: 'flex-end',
    },
    overlay: {
        backgroundColor: '#007AFF',
        padding: 16,
    },
    bannerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
    },
    bannerSubtitle: {
        fontSize: 16,
        color: '#f0f0f0',
        marginTop: 4,
    },
    headerCard: {
        backgroundColor: '#f9f9f9',
        marginHorizontal: 16,
        marginTop: 12,
        borderRadius: 10,
        paddingVertical: 10,
    },
    sectionCard: {
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 10,
        backgroundColor: '#ffffff',
    },
    sectionTitle: {
        marginBottom: 8,
        color: '#007AFF',
        fontWeight: 'bold',
    },
    infoBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 6,
    },
    chip: {
        backgroundColor: '#D0E9FF',
        marginVertical: 6,
    },
    chipGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    skillChip: {
        backgroundColor: '#E0F0FF',
        marginBottom: 6,
    },
    iconRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        alignItems: 'center',
    },
    applyButton: {
        backgroundColor: '#007AFF',
        margin: 20,
        borderRadius: 8,
        paddingVertical: 8,
    },
});
