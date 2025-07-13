import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import {
  Text,
  Avatar,
  Appbar,
  Menu,
  Divider,
  IconButton,
  Portal,
  Modal,
} from 'react-native-paper';

import Internships from './Internships';
import About from './about';
import Blogs from './blogs';
import Contact from './contact';
import Chats from './chats';
import EditProfile from './Editprofile';
import EditResume from './Editresume';
import EditPreference from './editpreference';
import DeleteAccount from './deleteaccount';
import ChangePassword from './changepassword';


const { width } = Dimensions.get('window');

export default function Home() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifVisible, setNotifVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const slideAnim = useState(new Animated.Value(-280))[0];

  const toggleDrawer = () => {
    const toValue = drawerOpen ? -280 : 0;
    Animated.timing(slideAnim, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setDrawerOpen(!drawerOpen));
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -280,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setDrawerOpen(false));
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Navbar */}
      <Appbar.Header style={{ backgroundColor: '#001f5f' }}>
        <Appbar.Action icon="menu" color="#fff" onPress={toggleDrawer} />
        <Image source={require('../assets/images/logo.jpg')} style={{ width: 120, height: 35, resizeMode: 'contain' }} />
        <View style={{ flex: 1 }} />
        <Appbar.Action icon="bell-outline" color="#fff" onPress={() => setNotifVisible(true)} />
        <Appbar.Action icon="message-text-outline" color="#fff" onPress={() => setActiveTab('chats')} />
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TouchableOpacity onPress={() => setMenuVisible(true)}>
              <Avatar.Text size={32} label="D" style={{ backgroundColor: '#ddd', marginRight: 8 }} />
            </TouchableOpacity>
          }>
          <View style={styles.profileBox}>
            <Avatar.Text size={48} label="D" style={{ alignSelf: 'center', marginBottom: 8 }} />
            <Text style={{ fontWeight: 'bold', textAlign: 'center' }}>Dev Raj</Text>
            <Text style={{ textAlign: 'center', fontSize: 12 }}>01kingdev2005@gmail.com</Text>
          </View>
          <Divider />
          <Menu.Item title="Edit Profile" onPress={() => setActiveTab('editprofile')} />
          <Menu.Item title="Edit Resume" onPress={() => setActiveTab('editresume')} />
          <Menu.Item title="Edit Preferences" onPress={() => setActiveTab('editpreference')} />
          <Divider />
          <Menu.Item title="Change Password" onPress={() => setActiveTab('changepassword')} />
          <Menu.Item title="Delete My Account" titleStyle={{ color: 'red' }} onPress={() => setActiveTab('deleteaccount')} />
          <Menu.Item title="Logout" onPress={() => {}} />
        </Menu>
      </Appbar.Header>

      {/* Sidebar Drawer */}
      <Animated.View style={[styles.drawerContainer, { left: slideAnim }]}>
        <View style={styles.drawerHeader}>
          <View style={{ alignSelf: 'flex-end' }}>
            <IconButton icon="close" onPress={closeDrawer} />
          </View>
          <Avatar.Text size={48} label="D" />
          <Text style={styles.drawerName}>Dev Raj</Text>
          <Text style={styles.drawerEmail}>01kingdev2005@gmail.com</Text>
        </View>
        <Divider />
        <TouchableOpacity onPress={() => { setActiveTab('about'); closeDrawer(); }} style={styles.drawerItemCenter}>
          <Text style={styles.drawerItemLabel}>About</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setActiveTab('blogs'); closeDrawer(); }} style={styles.drawerItemCenter}>
          <Text style={styles.drawerItemLabel}>Blogs</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setActiveTab('contact'); closeDrawer(); }} style={styles.drawerItemCenter}>
          <Text style={styles.drawerItemLabel}>Contact Us</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Dynamic Tab Rendering */}
      {activeTab === 'home' ? (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text variant="headlineSmall">Hi, Dev! 👋</Text>
          <Text style={{ marginBottom: 16 }}>Let's help you land your dream career</Text>
          <Image
            source={require('../assets/images/homebanner.jpg')}
            style={{ width: '100%', height: 140, marginBottom: 16, borderRadius: 8 }}
            resizeMode="cover"
          />
          <Text variant="titleMedium" style={{ marginBottom: 8 }}>
            Latest Internship Opportunities
          </Text>
          <Internships />
        </ScrollView>
      ) : activeTab === 'internships' ? (
        <Internships />
      ) : activeTab === 'about' ? (
        <About />
      ) : activeTab === 'blogs' ? (
        <Blogs />
      ) : activeTab === 'contact' ? (
        <Contact />
      ) : activeTab === 'chats' ? (
        <Chats />
      ) : activeTab === 'editprofile' ? (
        <EditProfile />
      ) : activeTab === 'editresume' ? (
        <EditResume />
      ) : activeTab === 'editpreference' ? (
        <EditPreference />
      ) : activeTab === 'changepassword' ? (
        <ChangePassword />
      ) : activeTab === 'deleteaccount' ? (
        <DeleteAccount />
      ) : null}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <IconButton
          icon="home"
          iconColor={activeTab === 'home' ? '#fff' : '#001f5f'}
          containerColor={activeTab === 'home' ? '#001f5f' : '#fff'}
          onPress={() => setActiveTab('home')}
        />
        <IconButton
          icon="briefcase"
          iconColor={activeTab === 'internships' ? '#fff' : '#001f5f'}
          containerColor={activeTab === 'internships' ? '#001f5f' : '#fff'}
          onPress={() => setActiveTab('internships')}
        />
      </View>

      {/* Notifications Modal */}
      <Portal>
        <Modal visible={notifVisible} onDismiss={() => setNotifVisible(false)} contentContainerStyle={styles.notifBox}>
          <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>Notifications</Text>
          <Text>No new notifications</Text>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    position: 'absolute',
    top: 0,
    width: 280,
    height: '100%',
    backgroundColor: '#fff',
    zIndex: 10,
    elevation: 10,
  },
  drawerHeader: {
    padding: 16,
    alignItems: 'center',
  },
  drawerName: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  drawerEmail: {
    fontSize: 12,
    color: 'gray',
  },
  profileBox: {
    padding: 16,
    alignItems: 'center',
  },
  drawerItemLabel: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#001f5f',
    textAlign: 'center',
  },
  drawerItemCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    backgroundColor: '#001f5f',
  },
  notifBox: {
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 40,
    borderRadius: 8,
    alignItems: 'center',
  },
});
