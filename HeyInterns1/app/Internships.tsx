import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button, Card, Checkbox } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const internships = [
  {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
   {
    title: 'Sales Intern',
    company: 'Sapien Strategic Consulting LLP (RISE)',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '03 Jul, 2025',
    skills: ['Effective Communication', 'Marketing'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'Business Development Intern',
    company: 'VidUnit',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹ 5000 / Month',
    startDate: '02 Jul, 2025',
    skills: ['Effective Communication', 'Problem Solving'],
    openings: 2,
    posted: 'a day ago',
    logo: 'https://via.placeholder.com/40',
  },
  {
    title: 'HR Intern (Remote)',
    company: 'Pashet',
    location: 'Remote',
    duration: '5 Months',
    stipend: '₹ 5000 / Month',
    startDate: '01 Jul, 2025',
    skills: ['Performance Management System', 'Effective Communication'],
    openings: 2,
    posted: '4 days ago',
    logo: 'https://via.placeholder.com/40',
  },
];

export default function InternshipScreen() {
  const [filterVisible, setFilterVisible] = useState(false);
  const [checkedRemote, setCheckedRemote] = useState(false);
  const [checkedMumbai, setCheckedMumbai] = useState(false);
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Find Internships</Text>

      <TouchableOpacity style={styles.filterRow} onPress={() => setFilterVisible(true)}>
        <Icon name="filter-variant" size={18} color="#001F54" />
        <Text style={styles.filterText}>Filters</Text>
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal visible={filterVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.filterTitle}>Filter By Location</Text>

            <View style={styles.checkboxRow}>
              <Checkbox
                status={checkedRemote ? 'checked' : 'unchecked'}
                onPress={() => setCheckedRemote(!checkedRemote)}
                color="#1976D2"
              />
              <Text style={styles.checkboxLabel}>Remote</Text>
            </View>

            <View style={styles.checkboxRow}>
              <Checkbox
                status={checkedMumbai ? 'checked' : 'unchecked'}
                onPress={() => setCheckedMumbai(!checkedMumbai)}
                color="#1976D2"
              />
              <Text style={styles.checkboxLabel}>Mumbai</Text>
            </View>

            <Button mode="contained" onPress={() => setFilterVisible(false)} buttonColor="#1976D2">
              Apply Filters
            </Button>
          </View>
        </View>
      </Modal>

      {/* Internship Cards */}
      {internships.map((item, index) => (
        <Card key={index} style={styles.card}>
          <Card.Content>
            <View style={styles.cardTopRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.jobTitle}>{item.title}</Text>
                <Text style={styles.company}>{item.company}</Text>
              </View>
              <Image source={{ uri: item.logo }} style={styles.logoImg} />
            </View>

            <View style={styles.metaRow}>
              <Icon name="map-marker" size={16} color="#666" />
              <Text style={styles.metaText}>{item.location}</Text>

              <Icon name="calendar" size={16} color="#666" style={styles.iconGap} />
              <Text style={styles.metaText}>{item.duration}</Text>

              <Icon name="currency-inr" size={16} color="#666" style={styles.iconGap} />
              <Text style={styles.metaText}>{item.stipend}</Text>

              <Icon name="clock-outline" size={16} color="#666" style={styles.iconGap} />
              <Text style={styles.metaText}>Start - {item.startDate}</Text>
            </View>

            <Text style={styles.skills}>Skills - {item.skills.join(', ')}</Text>

            <View style={styles.actionRow}>
              <Text style={styles.posted}>Posted {item.posted}</Text>
              <View style={styles.btnGroup}>
                <Button mode="contained" style={styles.openingBtn}>
                  Openings {item.openings}
                </Button>
                <Button
                  mode="outlined"
                  style={styles.detailBtn}
                  labelStyle={{ color: '#1976D2', fontWeight: 'bold' }}
                  onPress={() =>
                    router.push({
                      pathname: './Details',
                      params: {
                        title: item.title,
                        company: item.company,
                        location: item.location,
                        duration: item.duration,
                        stipend: item.stipend,
                        startDate: item.startDate,
                        skills: item.skills.join(', '),
                        posted: item.posted,
                      },
                    })
                  }
                >
                  View Details
                </Button>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 12,
    color: '#001F54',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterText: {
    marginLeft: 6,
    fontWeight: '500',
    color: '#001F54',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    width: '80%',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkboxLabel: {
    fontSize: 14,
  },
  card: {
    borderRadius: 10,
    marginBottom: 16,
    backgroundColor: '#fff',
    elevation: 3,
  },
  cardTopRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  company: {
    fontSize: 13,
    color: '#666',
  },
  logoImg: {
    width: 40,
    height: 40,
    borderRadius: 5,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#444',
    marginLeft: 4,
  },
  iconGap: {
    marginLeft: 12,
  },
  skills: {
    fontSize: 13,
    color: '#0e4a78',
    marginBottom: 8,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  posted: {
    fontSize: 12,
    color: '#888',
  },
  btnGroup: {
    flexDirection: 'row',
    gap: 6,
  },
  openingBtn: {
    backgroundColor: '#1976D2',
    marginRight: 8,
  },
  detailBtn: {
    borderColor: '#1976D2',
    borderWidth: 1,
    borderRadius: 6,
  },
});