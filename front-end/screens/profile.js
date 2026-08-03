import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const navigation = useNavigation();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

useFocusEffect(
  useCallback(() => {
    loadProfile();
  }, [])
);
  const loadProfile = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (!userData) return;
      const user = JSON.parse(userData);
      const response = await api.get(`/profile/${user.id}`);
      console.log(response.data);

      setProfile(response.data);
    } catch (error) {
      console.log('Erreur : ', error);
      console.log(error.response?.status);
      console.log(error.response?.data);
      console.log(error.config?.url);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('user');
    navigation.replace('LoginAuth');
  }



  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const image = result.assets[0];
      const formData = new FormData();
      formData.append('avatar', {
        uri: image.uri,
        type: 'image/jpeg',
        name: 'avatar.jpg'
      });

      await api.post(`/profile/avatar/${profile.id}`,formData,{
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      loadProfile();
    }
  }

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#a2d582" />
      </View>
    );
  }

  return (
    <SafeAreaView
                edges={["left", "right"]}
                style={{flex: 1,backgroundColor: "#11140f",}}
                >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                    paddingHorizontal: 20,
                     paddingTop: 20,
                    paddingBottom: 100, 
                    }}
                >
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.brand}>Sehtifit</Text>
        <TouchableOpacity style={styles.bellButton}>
          <Ionicons name="notifications-outline" size={20} color="#e2e3da" />
        </TouchableOpacity>
      </View>

      {/* Avatar + identité */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarWrapper}>
          <Image
            source={
              profile?.avatar
                ? { uri: `http://192.168.1.106:8000/avatars/${profile.avatar}` }
                : require('../assets/default-avatar.png')
            }
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editBadge} onPress={pickImage}>
            <Ionicons name="pencil" size={14} color="#133800" />
          </TouchableOpacity>
        </View>

        <Text style={styles.profileName}>{profile?.username}</Text>
        {!!profile?.email && <Text style={styles.profileSubtitle}>{profile.email}</Text>}

        <TouchableOpacity style={styles.changePhotoButton} onPress={pickImage}>
          <Text style={styles.changePhotoText}>Changer la photo</Text>
        </TouchableOpacity>
      </View>

      {/* Section Compte */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons name="briefcase-outline" size={16} color="#a2d582" />
          <Text style={styles.sectionTitle}>COMPTE</Text>
        </View>

        <Text style={styles.label}>Username</Text>
        <Text style={styles.value}>{profile?.username}</Text>

        <View style={styles.rowDivider} />

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{profile?.email}</Text>
      </View>

      {/* Section Physique */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person-outline" size={16} color="#a2d582" />
          <Text style={styles.sectionTitle}>PHYSIQUE</Text>
        </View>

        <View style={styles.gridRow}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Gender</Text>
            <Text style={styles.value}>{profile?.gender}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Age</Text>
            <Text style={styles.value}>{profile?.age} ans</Text>
          </View>
        </View>

        <View style={styles.rowDivider} />

        <View style={styles.gridRow}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Height</Text>
            <Text style={styles.value}>{profile?.height} cm</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.value}>{profile?.weight} kg</Text>
          </View>
        </View>

        <View style={styles.rowDivider} />

        <Text style={styles.label}>Poids objectif</Text>
        <Text style={styles.value}>{profile?.goal_weight} kg</Text>
      </View>

      {/* Section Objectifs & Activité */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons name="trending-up-outline" size={16} color="#a2d582" />
          <Text style={styles.sectionTitle}>OBJECTIFS & ACTIVITÉ</Text>
        </View>

        <View style={styles.iconRow}>
          <View style={styles.iconBox}>
            <Ionicons name="flag-outline" size={18} color="#a2d582" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Goals</Text>
            <Text style={styles.value}>{profile?.goal}</Text>
          </View>
        </View>

        <View style={styles.rowDivider} />

        <View style={styles.iconRow}>
          <View style={styles.iconBox}>
            <Ionicons name="flash-outline" size={18} color="#a2d582" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Activity Level</Text>
            <Text style={styles.value}>{profile?.activity_level}</Text>
          </View>
        </View>

        <View style={styles.rowDivider} />

        <Text style={styles.label}>Jours d'entraînement</Text>
        <Text style={styles.value}>{profile?.training_days} jours/semaine</Text>

        <View style={styles.rowDivider} />

        <Text style={styles.label}>Planification des repas</Text>
        <Text style={styles.value}>{profile?.meal_planning}</Text>
      </View>

      {/* Paramètres (décoratif, non câblé dans le code d'origine) */}

      <TouchableOpacity style={styles.settingRow} onPress={()=>navigation.navigate('EditProfile', {
        profile: profile
        })}>
        <Ionicons name="pencil" size={20} color="#c2c9b9" />
        <Text style={styles.settingText}>modifier profile</Text>
        <Ionicons name="chevron-forward" size={18} color="#8c9384" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingRow}>
        <Ionicons name="settings-outline" size={20} color="#c2c9b9" />
        <Text style={styles.settingText}>Paramètres du compte</Text>
        <Ionicons name="chevron-forward" size={18} color="#8c9384" />
      </TouchableOpacity>

      

      {/* Déconnexion */}
      <TouchableOpacity onPress={logout} style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={18} color="#fff" />
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>

    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11140f',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#11140f',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  brand: {
    fontSize: 24,
    fontWeight: '700',
    color: '#a2d582',
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e201b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 128,
    height: 128,
    marginBottom: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 3,
    borderColor: '#a2d582',
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#a2d582',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#11140f',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e2e3da',
    marginBottom: 4,
  },
  profileSubtitle: {
    fontSize: 14,
    color: '#c2c9b9',
    marginBottom: 16,
  },
  changePhotoButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#42493d',
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e2e3da',
  },
  card: {
    backgroundColor: '#1e201b',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#282b25',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#a2d582',
  },
  label: {
    fontSize: 12,
    color: '#8c9384',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e2e3da',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#282b25',
    marginVertical: 12,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 16,
  },
  gridItem: {
    flex: 1,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(162,213,130,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1e201b',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#282b25',
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#e2e3da',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#b3261e',
    padding: 16,
    borderRadius: 14,
    marginTop: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});