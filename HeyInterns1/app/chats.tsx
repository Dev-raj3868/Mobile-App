// app/chats.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Appbar, Badge, Divider } from 'react-native-paper';

const chats = [
  {
    id: '1',
    company: 'CSTE International',
    position: 'AI-Powered Full-Stack Developer',
    message: "Hello, I'm Vaibhav, the founder of CSTE Group...",
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '2',
    company: 'Zeetsoft Tech Private Limited',
    position: 'No-Code Web Developer',
    message: 'Dear Candidate, Thank you for your application...',
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '3',
    company: 'Truly IAS',
    position: 'Web Development',
    message: 'Hello All, Thanks again for participating...',
    date: '07/07/2025',
    type: 'Internship',
  },
  {
    id: '1',
    company: 'CSTE International',
    position: 'AI-Powered Full-Stack Developer',
    message: "Hello, I'm Vaibhav, the founder of CSTE Group...",
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '2',
    company: 'Zeetsoft Tech Private Limited',
    position: 'No-Code Web Developer',
    message: 'Dear Candidate, Thank you for your application...',
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '3',
    company: 'Truly IAS',
    position: 'Web Development',
    message: 'Hello All, Thanks again for participating...',
    date: '07/07/2025',
    type: 'Internship',
  },
  {
    id: '1',
    company: 'CSTE International',
    position: 'AI-Powered Full-Stack Developer',
    message: "Hello, I'm Vaibhav, the founder of CSTE Group...",
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '2',
    company: 'Zeetsoft Tech Private Limited',
    position: 'No-Code Web Developer',
    message: 'Dear Candidate, Thank you for your application...',
    date: '08/07/2025',
    type: 'Job',
  },
  {
    id: '3',
    company: 'Truly IAS',
    position: 'Web Development',
    message: 'Hello All, Thanks again for participating...',
    date: '07/07/2025',
    type: 'Internship',
  },
];

export default function Chats() {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Messages" />
      </Appbar.Header>

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <Divider />}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push('/message')}
            style={{ padding: 16, backgroundColor: 'white' }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{item.company}</Text>
              <Text>{item.date}</Text>
            </View>
            <Text style={{ color: '#666' }}>{item.position}</Text>
            <Text numberOfLines={1} style={{ marginTop: 4 }}>{item.message}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
              <Badge style={{ backgroundColor: '#2979ff' }}>In-touch</Badge>
              <Badge style={{ backgroundColor: '#2979ff' }}>{item.type}</Badge>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}