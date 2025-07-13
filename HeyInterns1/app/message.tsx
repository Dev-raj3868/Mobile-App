// app/message.tsx
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TextInput, View } from 'react-native';
import { Appbar, Card, IconButton } from 'react-native-paper';

export default function Message() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [files, setFiles] = useState<any[]>([]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, message]);
      setMessage('');
    }
  };

  const pickDocument = async () => {
    let result = await DocumentPicker.getDocumentAsync({});
    if (result && result.assets) {
      setFiles([...files, ...result.assets]);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      setFiles([...files, result.assets[0]]);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => history.back()} />
        <Appbar.Content title="Zeetsoft Tech Private Limited" subtitle="No-Code Web Developer" />
      </Appbar.Header>

      <View style={{ backgroundColor: '#fff9c4', padding: 10 }}>
        <Text style={{ fontSize: 12, color: '#333' }}>
          Please reply in a professional manner and avoid using SMS language, emojis etc...
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Card style={{ marginBottom: 12 }}>
          <Card.Content>
            <Text>
              Dear Candidate,{"\n\n"}
              Thank you for your application. We are currently in the process of screening all
              submissions. Once this stage is complete, we will share the details and link for the
              briefing meeting with you as soon as possible.{"\n\n"}
              We appreciate your patience and interest.{"\n"}Best regards,{"\n"}
              support@portify.in{"\n"}
              portify.in
            </Text>
          </Card.Content>
        </Card>

        {messages.map((msg, index) => (
          <Card
            key={index}
            style={{
              marginBottom: 8,
              alignSelf: 'flex-end',
              backgroundColor: '#e3f2fd',
              maxWidth: '80%',
            }}
          >
            <Card.Content>
              <Text>{msg}</Text>
            </Card.Content>
          </Card>
        ))}

        {files.map((file, index) => (
          <Card
            key={`file-${index}`}
            style={{ marginBottom: 8, alignSelf: 'flex-end', backgroundColor: '#f0f0f0', maxWidth: '80%' }}
          >
            <Card.Content>
              {file.mimeType?.startsWith('image') ? (
                <Image source={{ uri: file.uri }} style={{ width: 150, height: 150 }} />
              ) : (
                <Text>{file.name || 'Document uploaded'}</Text>
              )}
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 8,
          borderTopWidth: 1,
          borderColor: '#ccc',
          backgroundColor: '#fff',
        }}
      >
        <IconButton icon="image" onPress={pickImage} />
        <IconButton icon="file" onPress={pickDocument} />
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: '#ddd',
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 8,
            marginHorizontal: 4,
          }}
          placeholder="Type your message..."
          value={message}
          onChangeText={setMessage}
        />
        <IconButton icon="send" iconColor="#2979ff" onPress={handleSend} />
      </View>
    </View>
  );
}
